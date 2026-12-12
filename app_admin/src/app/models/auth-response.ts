// holds the jwt the api sends back after login or register
export class AuthResponse {
  token: string;

  constructor() {
    this.token = '';
  }
}
