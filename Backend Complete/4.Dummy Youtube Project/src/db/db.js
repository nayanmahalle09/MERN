import mongoose from "mongoose";
import { DB_Name } from "../constants.js";

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(`${process.env.MongoDB_URL}/${DB_Name}`);

    console.log(`✅ MongoDB connected:
    HOST: ${connection.connection.host}
    PORT: ${connection.connection.port}
    DB Name: ${connection.connection.name}
    Ready State: ${connection.connection.readyState}`);
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    process.exit(1); // Exit app if DB connection fails
  }
};

export default connectDB;
