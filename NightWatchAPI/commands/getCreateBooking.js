
exports.command = async function ({ supertest }, baseUri, endpoint) {
 
       return await supertest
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
  };