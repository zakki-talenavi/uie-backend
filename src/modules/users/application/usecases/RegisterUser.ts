import { IUserRepository } from "../../infrastructure/repositories/UserRepositoryFunction";
import { RegisterUserDTO } from "../../validation";

export class RegisterUser {
  constructor(private userRepository: IUserRepository) {}

  async execute(input: RegisterUserDTO) {
    // cek apakah user sudah ada
    const existing = await this.userRepository.findByEmail(input.email);
    if (existing) {
      throw new Error("User already exists");
    }

    // create user baru
    const user = await this.userRepository.createUser(input.email, input.name, input.password);
    return user;
  }
}
