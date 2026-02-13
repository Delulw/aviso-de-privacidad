from flask import Blueprint, render_template, request, redirect, url_for, session
from werkzeug.security import generate_password_hash, check_password_hash
from .db import get_connection

main = Blueprint("main", __name__)

@main.before_request
def require_login():
    if request.endpoint is None:
        return

    public_routes = {
        "main.login_form",
        "main.login",
        "main.register",
        "main.signup"
    }

    if request.endpoint.startswith("static"):
        return

    if request.endpoint in public_routes:
        return

    if "user_id" not in session:
        return redirect(url_for("main.login_form"))

@main.route("/")
def index():
    return render_template("index.html")

@main.route("/tramite", methods=["GET", "POST"])
def tramite():
    if "user_id" not in session:
        return redirect(url_for("main.login_form"))

    if request.method == "POST":
        tipo_tramite = request.form["tipo_tramite"]
        discapacidad = request.form.get("discapacidad", "ninguna")

        with get_connection() as conn:
            with conn.cursor() as cur:
                cur.execute("""
                    INSERT INTO tramites (
                        usuario_id,
                        curp,
                        email,
                        tipo_tramite,
                        discapacidad
                    )
                    VALUES (%s, %s, %s, %s, %s)
                """, (
                    session["user_id"],
                    session["curp"],
                    session["email"],
                    tipo_tramite,
                    discapacidad
                ))
                conn.commit()

        return redirect(url_for("main.index"))

    return render_template(
        "tramite.html",
        email=session["email"],
        curp=session["curp"]
    )

@main.route("/login")
def login_form():
    return render_template("loggin.html")

@main.route("/auth/login", methods=["POST"])
def login():
    email = request.form.get("email")
    password = request.form.get("password")

    if not email or not password:
        return "Faltan datos", 400

    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute("""
                SELECT id, email, curp, password_hash
                FROM usuarios
                WHERE email = %s
            """, (email,))
            user = cur.fetchone()

    if user is None:
        return "Usuario no encontrado", 401

    user_id, email_db, curp, password_hash = user

    if not check_password_hash(password_hash, password):
        return "Contraseña incorrecta", 401

    session.permanent = True
    session["user_id"] = user_id
    session["email"] = email_db
    session["curp"] = curp

    return redirect(url_for("main.index"))

@main.route("/auth/signup", methods=["GET", "POST"])
def signup():
    if request.method == "POST":
        curp = request.form.get("curp")
        email = request.form.get("email")
        password = request.form.get("password")

        if not curp or not email or not password:
            return "Faltan datos", 400

        if len(password) < 8:
            return "Contraseña muy corta", 400

        password_hash = generate_password_hash(password)

        try:
            with get_connection() as conn:
                with conn.cursor() as cur:
                    cur.execute(
                        """
                        INSERT INTO usuarios (curp, email, password_hash)
                        VALUES (%s, %s, %s)
                        """,
                        (curp, email, password_hash)
                    )
                conn.commit()

            return redirect(url_for("main.login_form"))

        except Exception as e:
            return f"Error al registrar usuario: {e}", 400

    return render_template("signup.html")

@main.route("/auth/logout")
def logout():
    session.clear()
    return redirect(url_for("main.login_form"))
