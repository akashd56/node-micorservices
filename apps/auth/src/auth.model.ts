import { model, Schema, type InferSchemaType } from "mongoose";

interface IUser {
  email: string;
  password: string;
}

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

type User = InferSchemaType<typeof userSchema>;
const UserModel = model("User", userSchema);

export { type User, UserModel };
