const path = require('path');
const readExcel = require('../commands/readExcel').command;

const EXCEL_FILE = path.resolve(__dirname, '../test_data/bookingData.xlsx');

describe('Restful Booker – Excel-driven tests', function () {
    this.tags = ['booking_post_excel'];

  [0, 1, 2, 3, 4].forEach(function (rowIndex) {
    it(`POST /booking - row ${rowIndex}`, async function ({ supertest }) {
      const bookingPayload = await readExcel(EXCEL_FILE, rowIndex);

      await supertest
        .request('https://restful-booker.herokuapp.com')
        .post('/booking')
        .set('Content-Type', 'application/json')
        .set('Accept', 'application/json')
        .send(bookingPayload)
        .expect(200)
        .expect('Content-Type', /json/)
        .then(function (response) {
          const body = response._body;
          console.log('Response Body:', body);

          // bookingid assertion
          expect(body.bookingid).to.not.be.undefined;

          // field-by-field assertion against Excel payload
          expect(body.booking.firstname).to.equal(bookingPayload.firstname);
          expect(body.booking.lastname).to.equal(bookingPayload.lastname);
          expect(body.booking.totalprice).to.equal(bookingPayload.totalprice);
          expect(body.booking.depositpaid).to.equal(bookingPayload.depositpaid);
          expect(body.booking.additionalneeds).to.equal(bookingPayload.additionalneeds);
          expect(body.booking.bookingdates.checkin).to.equal(bookingPayload.bookingdates.checkin);
          expect(body.booking.bookingdates.checkout).to.equal(bookingPayload.bookingdates.checkout);

          console.log('Booking ID       :', body.bookingid);
          console.log('First Name       :', body.booking.firstname);
          console.log('Last Name        :', body.booking.lastname);
          console.log('Total Price      :', body.booking.totalprice);
          console.log('Deposit Paid     :', body.booking.depositpaid);
          console.log('Additional Needs :', body.booking.additionalneeds);
          console.log('Check In         :', body.booking.bookingdates.checkin);
          console.log('Check Out        :', body.booking.bookingdates.checkout);
        });
    });
  });
});

