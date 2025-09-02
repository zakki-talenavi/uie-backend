import jwt, { SignOptions } from "jsonwebtoken";

const SECRET_KEY = process.env.JWT_SECRET || "secret_key";
const options: SignOptions = { expiresIn: "1h" };

export const jwtService = {
  sign: (payload: object, expiresIn: string | number = "1h") => {
    return jwt.sign(payload, SECRET_KEY as jwt.Secret, options);
  },

  verify: (token: string) => {
    try {
      return jwt.verify(token, SECRET_KEY);
    } catch (err) {
      return null;
    }
  },
};
