// mock jwts for testing the login logic without calling the api
// the angular side only reads the payload so a fake signature is fine here...
function makeToken(payload: object): string {
  return (
    btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' })) +
    '.' +
    btoa(JSON.stringify(payload)) +
    '.mock-signature'
  );
}

const now = Math.floor(Date.now() / 1000);

// expires an hour from now so the user counts as logged in
export const validToken = makeToken({
  _id: 'mockuser1',
  email: 'admin@travlr.com',
  name: 'Tristan Ponte',
  exp: now + 3600,
});

// expired an hour ago so the user should be treated as logged out
export const expiredToken = makeToken({
  _id: 'mockuser1',
  email: 'admin@travlr.com',
  name: 'Tristan Ponte',
  exp: now - 3600,
});
