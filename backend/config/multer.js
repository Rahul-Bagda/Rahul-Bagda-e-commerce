import multer from "multer";
import fs from "fs";

// Ensure directories exist
const excelDir = "uploads/excel";
const imageDir = "uploads/images";
[excelDir, imageDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === "file") cb(null, excelDir);        // for Excel file
    else if (file.fieldname === "images") cb(null, imageDir); // for image files
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const uploads = multer({ storage });
export default uploads;
