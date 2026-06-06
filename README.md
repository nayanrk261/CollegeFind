# CollegeFind - College Discovery & Comparison Platform

CollegeFind is a premium web application built to help engineering aspirants in India search, filter, and compare top-tier engineering institutions. The application is built using a modern full-stack web architecture with Next.js 14, TypeScript, TailwindCSS, PostgreSQL, and Prisma ORM.

## 🚀 Key Features

1. **College Discover Directory (`/`)**:
   - Live search by college name, city, state, or course.
   - Comprehensive sidebar filtering by state, annual tuition fees range, and minimum rating.
   - Rich college info cards displaying location, average placement package (LPA), highest package, student rating, and course tags.
   - Desktop and fully responsive mobile filter drawer UI layouts.

2. **Side-by-Side Comparison (`/compare`)**:
   - Compare up to 3 colleges at a time.
   - In-depth, side-by-side comparison table including annual fees, student rating, average and highest placements, ROI value ratios, featured programs, recruiters, and institution descriptions.
   - Live autocomplete search input on the page to search and add colleges directly.
   - Click-to-remove actions.
   - Clear all triggers and under-limit recommendations.

3. **In-depth Details View (`/colleges/[id]`)**:
   - Beautiful hero section highlighting name, rating, address, and AICTE approval tag.
   - Tabbed navigation layout:
     - **Overview**: Description, campus highlights, and Frequently Asked Questions (FAQ).
     - **Courses Offered**: Course directory of B.Tech programs.
     - **Placements**: Stat dashboard detailing average and highest salaries, ROI factor, and a dynamic ROI Calculator detailing investment recovery timeline.
     - **Reviews**: Aggregated student sentiments, verified review logs, and a working submission form to post a review and view it in real-time.

4. **Zero-Config Resilient DB Fallback**:
   - The application has a built-in query layer (`src/lib/db.ts`) that automatically checks for a PostgreSQL connection.
   - If PostgreSQL is available, it retrieves all data from the database.
   - If `DATABASE_URL` is missing or the database is down/unreachable, it seamlessly and silently falls back to local in-memory query processing using seed mock data. This guarantees zero-config offline runs out of the box.

---

## 🛠️ Tech Stack & Dependencies

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [TailwindCSS 3](https://tailwindcss.com/)
- **Programming Language**: [TypeScript](https://www.typescriptlang.org/)
- **Database Connector**: [Prisma Client 7](https://www.prisma.io/)
- **Database Engine**: [PostgreSQL](https://www.postgresql.org/) (Hosted on Neon)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 💾 Database Schema

The platform defines a `College` database model in Prisma with the following schema details:

```prisma
model College {
  id         Int      @id @default(autoincrement())
  name       String
  location   String
  state      String
  fees       Int      // Annual tuition fees in INR
  rating     Float    // Overall rating out of 5
  overview   String   @db.Text
  courses    String[] // e.g. ["Computer Science", "Electrical Engineering"]
  placements Json     // { avgPackage: number, highestPackage: number, topRecruiters: string[] }
  reviews    Json     // [ { author: string, rating: number, comment: string } ]
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
}
```

---

## 📦 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Generate Prisma Client
Ensure that the Prisma Client is generated locally:
```bash
npx prisma generate
```

### 3. Database Connection (Optional)
If you want to use a live PostgreSQL database:
- Create a `.env` file in the root directory.
- Add your PostgreSQL connection string:
  ```env
  DATABASE_URL="postgresql://username:password@host:port/database_name?sslmode=require"
  ```
- Run Prisma migrations to create the tables:
  ```bash
  npx prisma migrate dev --name init
  ```
- Seed the database:
  ```bash
  npx prisma db seed
  ```

*Note: If no `.env` or `DATABASE_URL` is set, the application will fallback to using the mock data automatically.*

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
