import ExcelJS from "exceljs";

export async function parseExcel(buffer) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(buffer);
  const worksheet = workbook.worksheets[0];

  const products = [];

  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return; // Skip header row

    const [
      name,
      description,
      price,
      offerPrice,
      image,
      category,
      inStock,
    ] = row.values.slice(1);

    // Safely extract text from Excel cell (supports richText, hyperlinks, formulas)
    const extractCellValue = (cell) => {
      if (!cell) return '';
      if (typeof cell === 'object') {
        if (cell.richText) {
          return cell.richText.map(rt => rt.text).join('').trim();
        }
        if (cell.text) return cell.text.toString().trim();
        if (cell.hyperlink) return cell.hyperlink.toString().trim();
        return '';
      }
      return String(cell).trim();
    };

    const parsedImage = extractCellValue(image);
    const parsedDescription = extractCellValue(description);

    products.push({
      name: extractCellValue(name),
      description: parsedDescription.split(',').map(d => d.trim()),
      price: Number(price),
      offerPrice: Number(offerPrice),
      image: parsedImage, // e.g., "img1.jpg,img2.jpg"
      category: extractCellValue(category),
      inStock: inStock === true || inStock === "true"
    });
  });

  return products;
}
