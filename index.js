const XLSX = require("xlsx");
console.log("SheetJS version:", XLSX.version);
const ws = XLSX.utils.aoa_to_sheet([["id", "name"], [1, "test"]]);
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
XLSX.writeFile(wb, "out.xlsx");
