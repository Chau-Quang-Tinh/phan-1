const express = require("express");
const router = express.Router();
const supplierController = require("../controllers/supplierController");

router.get("/", supplierController.getAll);
router.post("/create", supplierController.create);

module.exports = router;
