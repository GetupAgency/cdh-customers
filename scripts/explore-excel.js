import XLSX from 'xlsx';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const excelPath = join(__dirname, '../../data/clients_export_CafdelHomme_09_31.xlsx');

const workbook = XLSX.readFile(excelPath);
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];

// Get the range of the sheet
const range = XLSX.utils.decode_range(sheet['!ref']);
console.log('Sheet name:', sheetName);
console.log('Range:', sheet['!ref']);
console.log('Rows:', range.e.r + 1);
console.log('Columns:', range.e.c + 1);

// Get headers (first row)
const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });
console.log('\nHeaders:');
console.log(data[0]);

console.log('\nFirst 3 rows of data:');
for (let i = 1; i <= 3 && i < data.length; i++) {
  console.log(`Row ${i}:`, data[i]);
}
