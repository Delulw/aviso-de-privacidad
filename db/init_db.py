from pathlib import Path
import psycopg

BASE_DIR = Path(__file__).resolve().parent
SCHEMA_PATH = BASE_DIR / "schema.sql"

DB_NAME = "licencias"
DB_USER = "postgres"
DB_PASSWORD = "12345"
DB_HOST = "localhost"
DB_PORT = 5432


def create_database():
    with psycopg.connect(
        dbname="postgres",
        user=DB_USER,
        password=DB_PASSWORD,
        host=DB_HOST,
        port=DB_PORT,
        autocommit=True
    ) as conn:
        with conn.cursor() as cur:
            cur.execute(
                f"SELECT 1 FROM pg_database WHERE datname = %s",
                (DB_NAME,)
            )
            exists = cur.fetchone()

            if not exists:
                cur.execute(f"CREATE DATABASE {DB_NAME}")
                print(f"Base de datos '{DB_NAME}' creada")
            else:
                print(f"ℹLa base de datos '{DB_NAME}' ya existe")


def apply_schema():
    with open(SCHEMA_PATH, "r", encoding="utf-8") as f:
        schema_sql = f.read()

    with psycopg.connect(
        dbname="licencias",
        user="postgres",
        password="12345",
        host="localhost",
        port=5432
    ) as conn:
        with conn.cursor() as cur:
            cur.execute(schema_sql)
            conn.commit()

    print("Esquema aplicado correctamente")


if __name__ == "__main__":
    create_database()
    apply_schema()
