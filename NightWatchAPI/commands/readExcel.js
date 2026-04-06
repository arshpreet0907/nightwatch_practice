const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

const excelfun=function (filePath, rowIndex) {
  const file = fs.readFileSync(filePath);
  const workbook = XLSX.read(file, { type: 'buffer' });
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const testData = XLSX.utils.sheet_to_json(sheet);

  if (rowIndex < 0 || rowIndex >= testData.length) {
    throw new Error(
      `readExcel: rowIndex ${rowIndex} is out of range. Sheet has ${testData.length} data row(s).`
    );
  }

  const raw = testData[rowIndex];

  const bookingPayload = {
    firstname: String(raw.firstname),
    lastname: String(raw.lastname),
    totalprice: Number(raw.totalprice),
    depositpaid: String(raw.depositpaid).toLowerCase() === 'true',
    bookingdates: {
      checkin: String(raw.checkin),
      checkout: String(raw.checkout),
    },
    additionalneeds: String(raw.additionalneeds),
  };

  return bookingPayload;
};

// [0, 1, 2, 3, 4].forEach(function (rowIndex) {
//   const result = excelfun( path.resolve(__dirname, '../test_data/bookingData.xlsx'), rowIndex);
//   console.log(`Row ${rowIndex+1} →`, result);
// });

module.exports = {
  command: excelfun
};