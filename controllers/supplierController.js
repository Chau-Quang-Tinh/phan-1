const Supplier = require("../models/Supplier");

exports.getAll = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render("suppliers/index", { suppliers });
};

exports.create = async (req, res) => {
  await Supplier.create(req.body);
  res.redirect("/suppliers");
};
