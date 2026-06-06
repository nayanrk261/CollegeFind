import { PrismaClient } from "@prisma/client";
import { mockColleges } from "../src/lib/mockData";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting database seeding...");

  // Since DATABASE_URL might not be active, let's try a connection check first
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch (error) {
    console.error("Could not connect to the database. Seeding skipped.");
    console.log("For local development, the app will automatically fall back to using in-memory mock data.");
    return;
  }

  const count = await prisma.college.count();
  if (count > 0) {
    console.log(`Database already has ${count} colleges. Seeding skipped.`);
    return;
  }

  console.log(`Seeding ${mockColleges.length} colleges...`);
  for (const c of mockColleges) {
    const { id, ...dataWithoutId } = c;
    await prisma.college.create({
      data: {
        ...dataWithoutId,
        placements: JSON.parse(JSON.stringify(c.placements)),
        reviews: JSON.parse(JSON.stringify(c.reviews)),
      },
    });
  }

  console.log("Database seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
