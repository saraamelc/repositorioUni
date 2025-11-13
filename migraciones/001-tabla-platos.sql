CREATE EXTENSION IF NOT EXISTS "uuid-ossp"; -- para generar UUIDs

CREATE TABLE IF NOT EXISTS platos (
    idPlato UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombrePlato VARCHAR(100) NOT NULL,
    ingredienteAdicional VARCHAR(100) NULL
);
