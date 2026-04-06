describe('api testing', function () {

  it('get random joke api test', async function ({ supertest }) {
    await supertest
      .request("https://official-joke-api.appspot.com")
      .get("/random_joke") // endpoint
      .expect(200)
      .expect('Content-Type', /json/)
      .then(function (response) {
        const joke = response._body;

        // Response should be a single joke object (not empty)
        expect(joke).to.be.an('object');

        // Must have the required joke fields
        expect(joke).to.have.property('id');
        expect(joke).to.have.property('setup');
        expect(joke).to.have.property('punchline');

        // Setup and punchline should be non-empty strings
        expect(joke.setup).to.be.a('string');
        expect(joke.punchline).to.be.a('string');

        // console.log(response._body);                        // full body
        // console.log(response._body.id);   // specific attribute
        // console.log(JSON.stringify(response._body, null, 2)); // pretty printed
      });
  });
it('get country info api test', async function ({ supertest }) {
  await supertest
    .request("https://restcountries.com")
    .get("/v3.1/name/india?fullText=true")
    .expect(200)
    .expect('Content-Type', /json/)
    .then(function (response) {
      const country = response._body[0];

      expect(response._body).to.be.an('array');
      expect(country.name.common).to.equal('India');
      expect(country.population).to.be.a('number');
      expect(country.region).to.equal('Asia');

    //   console.log(response._body);                        
    });
});
 });