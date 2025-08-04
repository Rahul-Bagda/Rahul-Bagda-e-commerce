import multer from "multer";

const storage = multer.memoryStorage(); // keep file in memory
const uploads = multer({ storage });

export default uploads;
