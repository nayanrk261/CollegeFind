import { PrismaClient } from "@prisma/client";
import { mockColleges } from "./mockData";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let prisma: any;
let isPrismaAvailable = false;

if (process.env.DATABASE_URL) {
  try {
    const globalRef = global as typeof globalThis & { prisma?: PrismaClient };
    if (process.env.NODE_ENV === "production") {
      prisma = new PrismaClient();
    } else {
      if (!globalRef.prisma) {
        globalRef.prisma = new PrismaClient();
      }
      prisma = globalRef.prisma;
    }
    isPrismaAvailable = true;
  } catch (error) {
    console.warn("Prisma failed to initialize:", error);
    isPrismaAvailable = false;
  }
}

export async function checkDbConnection(): Promise<boolean> {
  if (!isPrismaAvailable || !prisma) return false;
  try {
    // Simple query to verify connection
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}

// Function to fetch colleges (from DB if available, else mock data)
export async function getColleges(filters: {
  search?: string;
  state?: string;
  minFees?: number;
  maxFees?: number;
  minRating?: number;
  page?: number;
  limit?: number;
}) {
  const page = filters.page || 1;
  const limit = filters.limit || 10;
  const skip = (page - 1) * limit;

  const hasDb = await checkDbConnection();

  if (hasDb) {
    try {
      // Build Prisma Query
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const where: any = {};

      if (filters.search) {
        where.OR = [
          { name: { contains: filters.search, mode: "insensitive" } },
          { location: { contains: filters.search, mode: "insensitive" } },
          { state: { contains: filters.search, mode: "insensitive" } },
          { courses: { hasSome: [filters.search] } }
        ];
      }

      if (filters.state) {
        where.state = { equals: filters.state, mode: "insensitive" };
      }

      if (filters.minFees !== undefined || filters.maxFees !== undefined) {
        where.fees = {};
        if (filters.minFees !== undefined) where.fees.gte = filters.minFees;
        if (filters.maxFees !== undefined) where.fees.lte = filters.maxFees;
      }

      if (filters.minRating !== undefined) {
        where.rating = { gte: filters.minRating };
      }

      const total = await prisma.college.count({ where });
      const colleges = await prisma.college.findMany({
        where,
        skip,
        take: limit,
        orderBy: { rating: 'desc' }
      });

      return {
        colleges,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        isMock: false
      };
    } catch (error) {
      console.warn("DB query failed, falling back to mock data:", error);
    }
  }

  // Mock Data Fallback
  let filtered = [...mockColleges];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.courses.some((course) => course.toLowerCase().includes(q))
    );
  }

  if (filters.state) {
    const s = filters.state.toLowerCase();
    filtered = filtered.filter((c) => c.state.toLowerCase() === s);
  }

  if (filters.minFees !== undefined) {
    filtered = filtered.filter((c) => c.fees >= filters.minFees!);
  }

  if (filters.maxFees !== undefined) {
    filtered = filtered.filter((c) => c.fees <= filters.maxFees!);
  }

  if (filters.minRating !== undefined) {
    filtered = filtered.filter((c) => c.rating >= filters.minRating!);
  }

  // Sort by rating desc like the database query
  filtered.sort((a, b) => b.rating - a.rating);

  const total = filtered.length;
  const colleges = filtered.slice(skip, skip + limit);

  return {
    colleges,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    isMock: true
  };
}

export async function getCollegeById(id: number) {
  const hasDb = await checkDbConnection();

  if (hasDb) {
    try {
      const college = await prisma.college.findUnique({
        where: { id }
      });
      if (college) {
        return { ...college, isMock: false };
      }
    } catch (error) {
      console.warn(`Failed to fetch college id ${id} from DB:`, error);
    }
  }

  const mock = mockColleges.find((c) => c.id === id);
  if (mock) {
    return { ...mock, isMock: true };
  }
  return null;
}

export async function getCollegesForComparison(ids: number[]) {
  const hasDb = await checkDbConnection();

  if (hasDb) {
    try {
      const colleges = await prisma.college.findMany({
        where: {
          id: { in: ids }
        }
      });
      // Sort to match order of requested ids
      colleges.sort((a: { id: number }, b: { id: number }) => ids.indexOf(a.id) - ids.indexOf(b.id));
      return colleges;
    } catch (error) {
      console.warn("Failed to fetch colleges for comparison from DB:", error);
    }
  }

  const mocks = mockColleges.filter((c) => ids.includes(c.id));
  mocks.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id));
  return mocks;
}

// Function to seed database (used in /api/colleges/seed or prisma/seed.ts)
export async function seedDatabase() {
  const hasDb = await checkDbConnection();
  if (!hasDb) {
    return { success: false, message: "No database connection available." };
  }

  try {
    const count = await prisma.college.count();
    if (count > 0) {
      return { success: true, message: `Database already seeded. ${count} colleges found.` };
    }

    for (const c of mockColleges) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { id, ...dataWithoutId } = c;
      await prisma.college.create({
        data: {
          ...dataWithoutId,
          placements: JSON.parse(JSON.stringify(c.placements)),
          reviews: JSON.parse(JSON.stringify(c.reviews))
        }
      });
    }

    return { success: true, message: `Successfully seeded ${mockColleges.length} colleges.` };
  } catch (error: unknown) {
    console.error("Error seeding database:", error);
    const message = error instanceof Error ? error.message : "Seeding failed.";
    return { success: false, message };
  }
}
