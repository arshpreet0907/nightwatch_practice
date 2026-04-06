describe('api testing', function () {
  it('get api test', async function({supertest, getWithQuery}) {
    const response = await getWithQuery({ supertest }, "/pet/findByStatus", { status: "available" });
   
    console.log(response)
  });
});