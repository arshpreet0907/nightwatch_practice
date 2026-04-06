exports.command = function getBookingById( {supertest, baseUri} , bookingId) {
  const endpoint =  `/booking/${bookingId}`;

  return supertest
    .request(baseUri)          // ✅ use .agent() not .request()
    .get(endpoint)
    .set('Accept', 'application/json')
    .set('Content-Type', 'application/json')
    .expect(200)
    .expect('Content-Type', /json/);
    
};