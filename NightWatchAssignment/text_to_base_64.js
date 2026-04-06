const user_name="custom_user_name"
const password="custom_password"

const base64_user_name=Buffer.from(user_name).toString('base64');
const base64_password=Buffer.from(password).toString('base64');

console.log(base64_user_name)
console.log(base64_password)

const original_user_name=Buffer.from(base64_user_name, 'base64').toString('utf-8')
const original_password=Buffer.from(base64_password, 'base64').toString('utf-8')

console.log(original_user_name)
console.log(original_password)