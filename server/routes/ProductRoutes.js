const express = require("express");
const { createProduct, getProducts, deleteProduct,getSingleProduct,getMyAds } =
  require("../controllers/ProductControllers");
const { protect } = require("../middleware/authMiddleware");
const multer = require("multer");

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "uploads/");
  },
  filename(req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ storage });

const router = express.Router();

router
  .route("/")
  .get(getProducts)
  .post(protect, upload.array("images", 12), createProduct);
  router.get("/my-ads", protect, getMyAds);

router.get("/:id",getSingleProduct );
// router.put("/:id", protect, upload.array("images", 12), updateProduct);

router.delete("/:id", protect, deleteProduct);

module.exports = router;
