import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import "dotenv/config";
import pg from "pg"; 


const { DATABASE_URL } = process.env;

if (!DATABASE_URL){
    throw new Error("Database url is not set");
}

const { Pool } = pg;
const adapter = new PrismaPg(new Pool({connectionString : DATABASE_URL}));

const prisma = new PrismaClient({adapter})
  

export default prisma;

