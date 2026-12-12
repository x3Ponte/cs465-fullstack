// what the Angular app needs to know about a user... no password hash or salt here
export class User {
  email: string;
  name: string;

  constructor() {
    this.email = '';
    this.name = '';
  }
}
