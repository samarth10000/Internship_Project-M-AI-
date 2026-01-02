// import { PrismaPg } from "@prisma/adapter-pg";
// import { PrismaClient } from "@prisma/client";
// import pg from "pg";
// import dotenv from "dotenv";

// dotenv.config();

// const connectionString = `${process.env.DATABASE_URL}`;

// const pool = new pg.Pool({ connectionString });
// const adapter = new PrismaPg(pool);
// const prisma = new PrismaClient({ adapter });

// export { prisma };

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default prisma;
