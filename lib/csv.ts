import { medicineTypes } from "./helpers";

const COLUMNS = [
  "name",
  "type",
  "strength",
  "manufacturer",
  "price",
  "stock",
  "expiryDate",
];

export const SAMPLE_CSV = [
  COLUMNS.join(","),
  "Ibuprofen,Tablet,400mg,Demo Pharma,30,100,2028-06-30",
  "Cough Syrup,Syrup,100ml,Demo Pharma,85.50,40,2028-01-31",
].join("\n");

export type MedicineRow = {
  name: string;
  type: string;
  strength: string;
  manufacturer: string;
  price: number;
  stock: number;
  expiryDate: string;
};

// Splits CSV text into rows and cells. Supports "quoted, text".
function parseCsv(text: string) {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (char === '"') {
      if (inQuotes && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      row.push(cell.trim());
      cell = "";
    } else if (char === "\n" && !inQuotes) {
      row.push(cell.trim());
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  row.push(cell.trim());
  rows.push(row);

  return rows;
}

// Accepts YYYY-MM-DD or DD-MM-YYYY and returns YYYY-MM-DD.
// Returns an empty string when the date is wrong.
function readDate(value: string) {
  const parts = value.split(/[-/]/);
  if (parts.length !== 3) return "";
  if (parts[0].length !== 4) parts.reverse();

  const [year, month, day] = parts;
  const date = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return "";

  // 31 February would move to March, so compare it again
  const parsed = new Date(date + "T00:00:00Z");
  const isReal =
    !isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date);
  return isReal ? date : "";
}

// Reads the medicines and explains every row that is not valid
export function readMedicineCsv(text: string) {
  const [header, ...lines] = parseCsv(text.replace(/^\uFEFF/, ""));
  const headerNames = header.map((h) => h.toLowerCase());
  const missing = COLUMNS.filter((c) => !headerNames.includes(c.toLowerCase()));

  if (missing.length > 0) {
    return {
      rows: [],
      errors: [`These columns are missing: ${missing.join(", ")}`],
    };
  }

  const rows: MedicineRow[] = [];
  const errors: string[] = [];

  lines.forEach((cells, index) => {
    if (cells.every((cell) => cell === "")) return; // empty line

    const get = (column: string) =>
      cells[headerNames.indexOf(column.toLowerCase())] ?? "";

    const type = medicineTypes.find(
      (t) => t.toLowerCase() === get("type").toLowerCase()
    );
    const price = Number(get("price"));
    const stock = Number(get("stock"));
    const expiryDate = readDate(get("expiryDate"));

    const problems: string[] = [];
    if (!get("name")) problems.push("name is empty");
    if (!get("strength")) problems.push("strength is empty");
    if (!type) problems.push(`type must be ${medicineTypes.join(", ")}`);
    if (get("price") === "" || !(price >= 0) || price === Infinity) {
      problems.push("price is not valid");
    }
    if (get("stock") === "" || !Number.isInteger(stock) || stock < 0) {
      problems.push("stock is not valid");
    }
    if (!expiryDate) problems.push("expiry date is not valid");

    if (problems.length > 0 || !type) {
      errors.push(`Row ${index + 2}: ${problems.join(", ")}`);
      return;
    }

    rows.push({
      name: get("name"),
      type,
      strength: get("strength"),
      manufacturer: get("manufacturer"),
      price,
      stock,
      expiryDate,
    });
  });

  return { rows, errors };
}
