const bookingPayload = require('../test_data/booking_payload.js');
describe('Restful Booker POST API Tests', function () {

    this.tags = ['booking_post'];
    let bookingid=0;
  it('POST /booking - should create a new booking', async function ({ supertest, globals }) {

    await supertest
      .request("https://restful-booker.herokuapp.com")
      .post("/booking")
      .set("Content-Type", "application/json")
      .set("Accept", "application/json")
      .send(bookingPayload)
      .expect(200)
      .expect("Content-Type", /json/)
      .then(function (response) {
        const body = response._body;
        console.log("Response Body:", body); // Log the entire response body for debugging

        // Assert bookingid exists (equivalent to extracting BookingResponse)
        expect(body.bookingid).to.not.be.undefined;
        bookingid = body.bookingid; // Store bookingid for potential future use

        // Assert booking fields (equivalent to response.getBooking().getXxx())
        expect(body.booking.firstname).to.be.equal(bookingPayload.firstname);
        expect(body.booking.lastname).to.be.equal(bookingPayload.lastname);
        expect(body.booking.totalprice).to.be.equal(bookingPayload.totalprice);
        expect(body.booking.depositpaid).to.be.equal(bookingPayload.depositpaid);
        expect(body.booking.additionalneeds).to.be.equal(bookingPayload.additionalneeds);

        // Assert nested bookingdates fields
        expect(body.booking.bookingdates.checkin).to.be.equal(bookingPayload.bookingdates.checkin);
        expect(body.booking.bookingdates.checkout).to.be.equal(bookingPayload.bookingdates.checkout);

        // Console logs mirroring the Java System.out.println statements
        console.log("Booking ID  : " + body.bookingid);
        console.log("First Name  : " + body.booking.firstname);
        console.log("Last Name   : " + body.booking.lastname);
        console.log("Total Price : " + body.booking.totalprice);
        console.log("Deposit Paid: " + body.booking.depositpaid);
        console.log("Additional Needs: " + body.booking.additionalneeds);
        console.log("Check In    : " + body.booking.bookingdates.checkin);
        console.log("Check Out   : " + body.booking.bookingdates.checkout);
      });
  });
  it('should get booking details for ID', async function ({ supertest }) {
    const baseUri = "https://restful-booker.herokuapp.com";

    const endpoint =  `/booking/${bookingid}`;

    await supertest
      .request(baseUri)         
      .get(endpoint)
      .set('Accept', 'application/json')
      .set('Content-Type', 'application/json')
      .expect(200)
      .expect('Content-Type', /json/)
      .then(function (response) {
        const booking = response._body;

        expect(booking).to.have.property('firstname');
        expect(booking).to.have.property('lastname');
        expect(booking).to.have.property('totalprice');
        expect(booking).to.have.property('depositpaid');
        expect(booking).to.have.property('bookingdates');
        expect(booking.bookingdates).to.have.property('checkin');
        expect(booking.bookingdates).to.have.property('checkout');
      });
  });
  it('PATCH /booking/:id - should partially update firstname, lastname and totalprice', async function ({ supertest, globals }) {

  const patchPayload = require('../test_data/booking_update_payload.js');
  
  const authResponse = await supertest
  .request("https://restful-booker.herokuapp.com")
  .post("/auth")
  .set("Content-Type", "application/json")
  .send({ username: "admin", password: "password123" });

  token = authResponse._body.token;

  await supertest
    .request("https://restful-booker.herokuapp.com")
    .patch(`/booking/${bookingid}`)
    .set("Content-Type", "application/json")
    .set("Accept", "application/json")
    .set("Cookie", `token=${token}`)
    .send(patchPayload)
    .expect(200)
    .expect("Content-Type", /json/)
    .then(function (response) {
      const body = response._body;
      console.log("Response Body:", body);

      // Assert the updated fields reflect the patch payload
      expect(body.firstname).to.be.equal(patchPayload.firstname);
      expect(body.lastname).to.be.equal(patchPayload.lastname);
      expect(body.totalprice).to.be.equal(patchPayload.totalprice);

      console.log("First Name  : " + body.firstname);
      console.log("Last Name   : " + body.lastname);
      console.log("Total Price : " + body.totalprice);
    });
});
});