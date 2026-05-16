# Supermarket Inventory System

ระบบจัดการและตรวจนับสินค้าออนไลน์ใน website 

- Node.js
- Express.js
- PostgreSQL
- Supabase
- EJS
- Bootstrap

---

# Features
- Add product
- Edit product
- Delete product
- Upload product image
- Modern pink UI design
- PostgreSQL database
- Supabase cloud database

---

# Installation
## 1. Clone Project

```bash
git clone https://github.com/YOUR_USERNAME/supermarket-app.git
```

---

## 2. Open Project

```bash
cd supermarket-app
```

---

## 3. Install Dependencies

```bash
npm install
```

---

## 4. Create .env File

Create `.env`

```env
DATABASE_URL=YOUR_SUPABASE_DATABASE_URL
```

Example:

```env
DATABASE_URL=postgresql://postgres:password@db.xxxxx.supabase.co:5432/postgres
```

---

## 5. Setup Database

Open Supabase SQL Editor and run:

```sql
CREATE TABLE products (

    id BIGSERIAL PRIMARY KEY,

    name TEXT NOT NULL,

    category TEXT,

    price NUMERIC(10,2),

    stock INTEGER,

    image TEXT,

    created_at TIMESTAMP DEFAULT NOW()

);
```

---

## 6. Run Project

```bash
npm start
```

---

# Open Website

```plaintext
http://localhost:3000
```

---

# Technologies Used

- Node.js
- Express.js
- PostgreSQL
- Supabase
- EJS
- Bootstrap# supermarket-app-by-Wisa
