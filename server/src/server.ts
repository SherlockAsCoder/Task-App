import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import { connectDB } from "./configs/db.config.js";

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
}).catch((err) => {
    console.error("Failed to connect to MongoDB:", err.message);
    process.exit(1);
});