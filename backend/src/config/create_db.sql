-- Ejecutar una sola vez en PostgreSQL
-- psql -U postgres -f create_db.sql

CREATE DATABASE lvogs_db
    WITH ENCODING='UTF8'
    LC_COLLATE='es_CO.UTF-8'
    LC_CTYPE='es_CO.UTF-8'
    TEMPLATE=template0;

CREATE USER lvogs_admin WITH PASSWORD 'lvogs2025_segura';
GRANT ALL PRIVILEGES ON DATABASE lvogs_db TO lvogs_admin;
