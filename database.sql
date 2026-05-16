CREATE TABLE products (

    id BIGSERIAL PRIMARY KEY,

    name TEXT NOT NULL,

    category TEXT,

    price NUMERIC(10,2),

    stock INTEGER,

    image TEXT,

    created_at TIMESTAMP DEFAULT NOW()

);