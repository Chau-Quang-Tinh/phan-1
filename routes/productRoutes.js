const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

// CRUD
router.get("/", productController.getAll);
router.post("/create", productController.create);
router.get("/delete/:id", productController.delete);
router.get("/edit/:id", productController.editForm);
router.post("/update/:id", productController.update);

module.exports = router;
