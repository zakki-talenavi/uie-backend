import { supabase } from "../../../../shared/supabaseClient";
import { PasswordUtils } from "../../../../utils/password";
import { User } from "../../domain/User";

// Kontrak (agar bisa mock pas testing)
export interface IUserRepository {
  createUser(email: string, name: string, password: string): Promise<void>;
  findByEmail(email: string): Promise<User | null>;
}

class UserRepositoryFunction implements IUserRepository {
  async createUser(email: string, name: string, password: string) {
    const hashedPassword = await PasswordUtils.hash(password);

    const { data, error } = await supabase.rpc("create_user", {
      p_email: email,
      p_name: name,
      p_password: hashedPassword,
    });

    if (error) throw new Error(error.message);
    return data;
  }

  async validateUser(email: string, password: string) {
    const { data, error } = await supabase
      .from("users")
      .select("id, email, name, password")
      .eq("email", email)
      .single();

    if (error || !data) return null;

    const isValid = await PasswordUtils.verify(data.password, password);
    return isValid ? data : null;
  }

  async findByEmail(email: string) {
    const { data, error } = await supabase.rpc("find_user_by_email", {
      p_email: email,
    });

    if (error) throw new Error(error.message);
    return data;
  }
}

export const userRepository = new UserRepositoryFunction();
