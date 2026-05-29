import { Strategy as LocalStrategy } from "passport-local";
import argon2 from "argon2";
import { UserModel } from "./auth.model.js";

const localStrategy = new LocalStrategy(
  {
    usernameField: "email",
  },
  async (email, password, done) => {
    try {
      const user = await UserModel.findOne({ email });

      if (!user || !(await argon2.verify(user.password, password))) {
        return done(null, false, { message: "invalid email or password" });
      }

      return done(null, user);
    } catch (error) {
      return done(error);
    }
  },
);

export { localStrategy };
