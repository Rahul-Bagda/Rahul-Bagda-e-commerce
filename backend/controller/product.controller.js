import Product from "../models/product.model.js";
import { parseExcel } from "../utils/parseExcelWithExcelJS.js"
import fs from "fs/promises"; 

// add product :/api/product/add
export const addProduct = async (req, res) => {
  try {
    const { name, price, offerPrice, description, category } = req.body;
    // const image = req.files?.map((file) => `/uploads/${file.filename}`);
    const image = req.files?.map((file) => file.filename);
    if (
      !name ||
      !price ||
      !offerPrice ||
      !description ||
      !category ||
      !image ||
      image.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields including images are required",
      });
    }

    const product = new Product({
      name,
      price,
      offerPrice,
      description,
      category,
      image,
    });

    const savedProduct = await product.save();

    return res.status(201).json({
      success: true,
      product: savedProduct,
      message: "Product added successfully",
    });
  } catch (error) {
    console.error("Error in addProduct:", error);

    return res
      .status(500)
      .json({ success: false, message: "Server error while adding product" });
  }
};

// get products :/api/product/get
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
// get single product :/api/product/id
export const getProductById = async (req, res) => {
  try {
    const { id } = req.body;
    const product = await Product.findById(id);
    res.status(200).json({ success: true, product });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
// change stock  :/api/product/stock
export const changeStock = async (req, res) => {
  try {
    const { id, inStock } = req.body;
    const product = await Product.findByIdAndUpdate(
      id,
      { inStock },
      { new: true }
    );
    res
      .status(200)
      .json({ success: true, product, message: "Stock updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// add multipul product  :/api/products/add
export const addMultipleProduct = async (req, res) => {
  try {
    const excelFile = req.files["file"]?.[0];
    const imageFiles = req.files["images"] || [];

    if (!excelFile || imageFiles.length === 0) {
      return res.status(400).json({ error: "Excel file and images are required." });
    }

    // Parse Excel
    const fileBuffer = await fs.readFile(excelFile.path);
    const products = await parseExcel(fileBuffer);

    // Map uploaded images by original filename (store only filename)
    const imageMap = {};
    imageFiles.forEach(file => {
      const original = file.originalname.trim().toLowerCase();
      imageMap[original] = file.filename; // ✅ Only filename now
    });

    // Final product list to save
    const finalProducts = products.map(prod => {
      const imageNames = prod.image?.split(",") || [];
      const matchedImages = imageNames.map(name =>
        imageMap[name.trim().toLowerCase()]
      ).filter(Boolean);

      // console.log("Raw image string from Excel:", prod.image);

      return {
        ...prod,
        image: matchedImages, // ✅ No full path
      };
    });

    // console.log(finalProducts);

    await Product.insertMany(finalProducts);

    res.status(200).json({
      message: "Products uploaded successfully",
      count: finalProducts.length,
    });

  } catch (error) {
    console.error("Upload failed:", error);
    res.status(500).json({ error: "Failed to upload products." });
  }
};
