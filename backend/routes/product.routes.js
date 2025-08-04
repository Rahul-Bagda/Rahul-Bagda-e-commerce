import express from "express";
// import uploads from "../middlewares/upload.js";

import { authSeller } from "../middlewares/authSeller.js";
import {
  addProduct,
  changeStock,
  getProductById,
  getProducts,
  addMultipleProduct,
} from "../controller/product.controller.js";
import  uploads  from "../config/multer.js"
const router = express.Router();

router.post("/add-product", authSeller, uploads.array("image", 4), addProduct);
router.get("/list", getProducts);
router.get("/id", getProductById);
router.post("/stock", authSeller, changeStock);

// ✅ New route for multiple product upload
router.post(
  "/add-multiple",
  authSeller,
  uploads.fields([
    { name: "file", maxCount: 1 },
    { name: "images", maxCount: 100 },
  ]),
  addMultipleProduct
);

export default router;
