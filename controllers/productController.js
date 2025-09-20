const Product = require("../models/Product");
const Supplier = require("../models/Supplier");

// Lấy danh sách sản phẩm (có populate supplier)
exports.getAll = async (req, res) => {
  const products = await Product.find().populate("supplierId");
  const suppliers = await Supplier.find(); // để hiển thị chọn nhà cung cấp khi thêm
  res.render("products/index", { products, suppliers });
};

// Tạo sản phẩm mới
exports.create = async (req, res) => {
  await Product.create(req.body);
  res.redirect("/products");
};

// Xóa sản phẩm
exports.delete = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect("/products");
};

// Form sửa sản phẩm
exports.editForm = async (req, res) => {
  const product = await Product.findById(req.params.id);
  const suppliers = await Supplier.find();
  res.render("products/edit", { product, suppliers });
};

// Cập nhật sản phẩm
exports.update = async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/products");
};
