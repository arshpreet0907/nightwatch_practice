const bookingPayload = require('../test_data/booking_payload.js');
describe('Restful Booker POST API Tests', function () {

    this.tags = ['booking_post'];

  it('POST /booking - should create a new booking', async function ({ supertest, postCreateBooking }) {
    const response = await postCreateBooking({ supertest }, "/booking", bookingPayload );
   
    console.log(response)
    
  });
  it('should get booking details for ID', async function ({ supertest,getCreateBooking }) {
    const baseUri = "https://restful-booker.herokuapp.com";

    const endpoint =  `/booking/${browser.globals.bookingid}`;

    const response = await getCreateBooking({ supertest }, baseUri,endpoint);
    console.log(response)
  });

   it('PATCH /booking/:id - should partially update firstname, lastname and totalprice', async function ({ supertest, patchCreateBooking }) {

  const patchPayload = require('../test_data/booking_update_payload.js');
  
  const response = await patchCreateBooking({ supertest }, patchPayload);
    console.log(response)
});
});