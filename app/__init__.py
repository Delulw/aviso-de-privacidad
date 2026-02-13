from flask import Flask
from datetime import timedelta

def create_app():
    app = Flask(__name__)

    app.config["SECRET_KEY"] = "dev-key"

    app.config["PERMANENT_SESSION_LIFETIME"] = timedelta(minutes=30)

    from .routes import main
    app.register_blueprint(main)

    return app
