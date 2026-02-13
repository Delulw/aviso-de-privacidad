import psycopg

def get_connection():
    return psycopg.connect(
        dbname="licencias",
        user="postgres",
        password="12345",
        host="localhost",
        port=5432
    )

def check_connection():
    try:
        with get_connection() as conn:
            with conn.cursor() as cur:
                cur.execute("SELECT * FROM usuarios;")
                result = cur.fetchone()

        print("Conexión exitosa a PostgreSQL:", result)

    except Exception as e:
        print("Error de conexión a PostgreSQL")
        print(e)

from werkzeug.security import generate_password_hash
users = [
    {
        "curp": "RAMJ900101HDFRRL01",
        "email": "juan@test.com",
        "password": "Password123"
    },
    {
        "curp": "LOPM920202MDFRRS02",
        "email": "maria@test.com",
        "password": "Seguro456"
    },
    {
        "curp": "HERN950303HDFRRT03",
        "email": "admin@test.com",
        "password": "Admin789"
    }
]

def insert_users():
    with get_connection() as conn:
        with conn.cursor() as cur:
            for user in users:
                password_hash = generate_password_hash(user["password"])

                cur.execute(
                    """
                    INSERT INTO usuarios (curp, email, password_hash)
                    VALUES (%s, %s, %s)
                    """,
                    (user["curp"], user["email"], password_hash)
                )

        conn.commit()

    print("Usuarios insertados correctamente")

if __name__ == "__main__":
    insert_users()

