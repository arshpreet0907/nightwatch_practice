describe('ReqRes POST API Tests', function () {

  this.tags = ['reqres_post'];
  
  // a new user to /api/users with name and job.
  it('POST /api/users - should create a new user', async function ({ supertest, globals }) {
    await supertest
      .request(globals.apiBaseUrl)
      .post('/api/users')
      .set(globals.defaultHeaders)
      .send(globals.newUser)
      .expect(201)
      .expect('Content-Type', /json/)
      .then(function (response) {
        expect(response._body.name).to.be.equal(globals.newUser.name);
        expect(response._body.job).to.be.equal(globals.newUser.job);
        expect(response._body.id).to.not.be.undefined;
      });
  });

  // /api/login with valid credentials.
  it('POST /api/login - should login and return a token', async function ({ supertest, globals }) {
    await supertest
      .request(globals.apiBaseUrl)
      .post('/api/login')
      .set(globals.defaultHeaders)
      .send(globals.loginCredentials)
      .expect(200) // it is authentication endpoint, so 200 is expected for successful login
      .expect('Content-Type', /json/)
      .then(function (response) {
        expect(response._body.token).to.not.be.undefined;
      });
  });

});