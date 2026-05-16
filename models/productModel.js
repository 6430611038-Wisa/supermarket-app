const db = require("./db");

exports.getAllProducts = async () => {

    const result = await db.query(
        "SELECT * FROM products ORDER BY id DESC"
    );

    return result.rows;
};

exports.getProductById = async (id) => {

    const result = await db.query(
        "SELECT * FROM products WHERE id = $1",
        [id]
    );

    return result.rows[0];
};

exports.createProduct = async (data) => {

    await db.query(
        `
        INSERT INTO products
        (name, category, price, stock, image)
        VALUES ($1, $2, $3, $4, $5)
        `,
        [
            data.name,
            data.category,
            data.price,
            data.stock,
            data.image
        ]
    );
};

exports.updateProduct = async (id, data) => {

    await db.query(
        `
        UPDATE products
        SET name=$1,
            category=$2,
            price=$3,
            stock=$4,
            image=$5
        WHERE id=$6
        `,
        [
            data.name,
            data.category,
            data.price,
            data.stock,
            data.image,
            id
        ]
    );
};

exports.deleteProduct = async (id) => {

    await db.query(
        "DELETE FROM products WHERE id=$1",
        [id]
    );
};