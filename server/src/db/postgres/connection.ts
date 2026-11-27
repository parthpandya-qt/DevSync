import {db} from "../../prisma/db.js";
import { contract } from "../../prisma/db.js";



const connectPostgres = async ():Promise<void> => {
    try{
        await db.connect();
        console.log("Postgres connected successfully to database:");
    }catch (error) {
        console.error("Postgres connection error:", error);
        process.exit(1);
    }
}

export const disconnectPostgres = async (): Promise<void> => {
  try {
    await db.close();

    console.log("PostgreSQL connection closed");
  } catch (error) {
    console.error("PostgreSQL disconnection failed:", error);
    throw error;
  }
};


export default connectPostgres;
