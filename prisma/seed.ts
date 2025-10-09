import { PrismaClient } from "generated/prisma";

const prisma = new PrismaClient();

async function main() {
    // Add your seed logic here
    console.log("Seeding database...");
    
    console.log("Database seeded.");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });