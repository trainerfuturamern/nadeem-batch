const express = require("express");
const { getAllProducts, editProduct, deleteProduct, createProduct } = require("../controllers/productController");
const { authUser, authorizeUser } = require("../middlewares/auth");
const router = express.Router();

router.route("/create").post(authUser,authorizeUser(["admin"]), createProduct);
router.route("/all").get(getAllProducts);
router.route("/edit-product").put(editProduct);
router.route("/delete-product").delete(deleteProduct);

module.exports = router;