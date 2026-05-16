const Product = require("../models/productModel");

const fs = require("fs");

exports.index = async (req, res) => {

    const products =
        await Product.getAllProducts();

    res.render("index", { products });
};

exports.showCreate = (req, res) => {

    res.render("create");
};

exports.create = async (req, res) => {

    const data = {
        name: req.body.name,
        category: req.body.category,
        price: req.body.price,
        stock: req.body.stock,
        image: req.file ? req.file.filename : null
    };

    await Product.createProduct(data);

    res.redirect("/");
};

exports.showEdit = async (req, res) => {

    const product =
        await Product.getProductById(
            req.params.id
        );

    res.render("edit", { product });
};

exports.update = async (req, res) => {

    const oldProduct =
        await Product.getProductById(
            req.params.id
        );

    let image = oldProduct.image;

    if(req.file){

        image = req.file.filename;

        if(oldProduct.image){

            fs.unlinkSync(
                `public/uploads/${oldProduct.image}`
            );
        }
    }

    const data = {
        name: req.body.name,
        category: req.body.category,
        price: req.body.price,
        stock: req.body.stock,
        image: image
    };

    await Product.updateProduct(
        req.params.id,
        data
    );

    res.redirect("/");
};

exports.delete = async (req, res) => {

    const product =
        await Product.getProductById(
            req.params.id
        );

    if(product.image){

        fs.unlinkSync(
            `public/uploads/${product.image}`
        );
    }

    await Product.deleteProduct(
        req.params.id
    );

    res.redirect("/");
};