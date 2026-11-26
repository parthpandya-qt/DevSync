import dotenv from "dotenv";
dotenv.config()
import connectMongoDB from "./db/mongoDb/connection";
import app from "./app";
import connectPostgres from "./db/postgres/connection";
import { disconnectPostgres } from "./db/postgres/connection";

const PORT = process.env.PORT || 5000;

Promise.all([
    connectMongoDB(),
    connectPostgres()
])
.then(() => {
    console.log("Both databases connected successfully");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch((error) => {
    console.error("Database connection failed:", error);
    process.exit(1);
});


