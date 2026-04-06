exports.command = async function getWithQuery({ supertest }, endpoint, queryParams = {}) {
    const params = new URLSearchParams(queryParams).toString();
    // const url = params ? `${endpoint}?${encodeURIComponent(params)}` : endpoint;
    const urlendpoint = `/pet/findByStatus?${params}`;
 
        await supertest
        .request("https://petstore.swagger.io/v2")
      .get(urlendpoint)
      .expect(200)
      .expect('Content-Type', /json/)
      .then(function(response){
          expect(response._body.length).to.be.greaterThan(0);
           expect(response._body[0]).to.have.property('name');
      });
  };