import mongoose from "mongoose";

const connectToDB = async (uri: string) => {
  try {
    await mongoose.connect(uri);
    console.info("connected to mongodb");
  } catch (error) {
    console.error("encountered error while connecting to mongodb: ", error);
    process.exit(1);
  }
};

export { connectToDB };
