exports.command = async function ({ supertest }, endpoint, bookingPayload) {
 
       return  await supertest
      .request("https://restful-booker.herokuapp.com")
      .post(endpoint)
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
        browser.globals.bookingid = body.bookingid; // Store bookingid for potential future use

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
  
  };