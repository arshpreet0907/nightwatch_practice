
exports.command = async function ({ supertest },patchPayload) {
 
  const authResponse = await supertest
  .request("https://restful-booker.herokuapp.com")
  .post("/auth")
  .set("Content-Type", "application/json")
  .send({ username: "admin", password: "password123" });

  token = authResponse._body.token;

  return await supertest
    .request("https://restful-booker.herokuapp.com")
    .patch(`/booking/${browser.globals.bookingid}`)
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
      
  };
