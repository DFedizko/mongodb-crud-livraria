import mongoose from "mongoose";

export const connectToDB = async () => {
    mongoose.connection.on("error", (err) => {
        console.error("Connection error:", err);
    });

    mongoose.connection.on("open", () => {
        console.log("🔥 Connection to the databse estabished successfully!");
    });

    await mongoose.connect(process.env.URI!);
};
