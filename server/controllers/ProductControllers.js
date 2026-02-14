const Product = require("../models/Product");

exports.createProduct = async (req, res) => {
  try {
    const { title, description, price } = req.body;

    const category = req.body.category
      ? JSON.parse(req.body.category)
      : null;

    const location = req.body.location
      ? JSON.parse(req.body.location)
      : null;

    const dynamicFields = req.body.dynamicFields
      ? JSON.parse(req.body.dynamicFields)
      : {};

    if (!title || !description || !price) {
      return res.status(400).json({
        message: "Title, description and price are required",
      });
    }

    if (!category?.main || !category?.sub) {
      return res.status(400).json({
        message: "Category is required",
      });
    }

    if (!location?.state || !location?.city) {
      return res.status(400).json({
        message: "Location is required",
      });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        message: "At least one image required",
      });
    }

    const product = await Product.create({
      title,
      description,
      price: Number(price),
      category,
      location,
      dynamicFields,
      images: req.files.map((file) => file.filename),
      user: req.user._id,
    });

    res.status(201).json(product);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const { keyword, category, sub } = req.query;

    let filter = {};

    if (keyword) {
      filter.title = { $regex: keyword, $options: "i" };
    }

    if (category) {
      filter["category.main"] = category;
    }

    if (sub) {
      filter["category.sub"] = sub;
    }

    const products = await Product.find(filter)
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.json(products);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("user", "name");

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await product.deleteOne();

    res.json({ message: "Product deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.getMyAds = async (req, res) => {
  try {
    console.log("req.user:", req.user);

    if (!req.user) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const products = await Product.find({
      user: req.user._id
    });

    console.log("Found products:", products.length);

    res.json(products);

  } catch (error) {
    console.log("MyAds Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    if (product.user.toString() !== req.user._id.toString())
      return res.status(401).json({ message: "Not authorized" });

    product.title = req.body.title;
    product.description = req.body.description;
    product.price = req.body.price;

    await product.save();

    res.json(product);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
