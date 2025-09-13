const exp = require("express");
const router = exp.Router();
const Product = require("../controllers/products");

router.route("/").get(Product.getAllProducts);
router.route("/static").get(Product.getAllProductsStatic);

module.exports = router;
