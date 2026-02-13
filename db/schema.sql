CREATE TABLE IF NOT EXISTS usuarios (
    id SERIAL PRIMARY KEY,
    curp VARCHAR(18) UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    CONSTRAINT min_password_length CHECK (length(password_hash) >= 8)
);

CREATE TABLE IF NOT EXISTS tramites (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER NOT NULL,
    curp VARCHAR(18) NOT NULL,
    email TEXT NOT NULL,

    tipo_tramite VARCHAR(20) NOT NULL
        CHECK (tipo_tramite IN ('licencia_nueva', 'renovacion', 'reposicion')),

    discapacidad VARCHAR(50) NOT NULL DEFAULT 'ninguna',
    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_usuario
        FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)
        ON DELETE CASCADE
);
