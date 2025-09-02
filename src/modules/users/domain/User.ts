export class User {
  constructor(
    public id: string,
    public email: string,
    public name: string,
  ) {}

  isEmailValid(): boolean {
    return /\S+@\S+\.\S+/.test(this.email);
  }
}
