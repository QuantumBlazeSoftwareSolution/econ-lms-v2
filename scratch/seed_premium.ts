import "dotenv/config";
import { db } from "../src/lib/db";
import { premiumCoursesTable } from "../src/lib/db/schemas";

async function seed() {
  console.log("Seeding premium courses...");
  
  const courses = [
    {
      title: "අනුකලනය | 2026 A/L | THEORY",
      description: "Integration (අනුකලනය) theory module specifically designed for 2026 A/L students. Includes full coverage and practice questions.",
      price: 4500,
      teacherName: "Prageeth Lakmal",
      duration: "30 days access",
      order: 1
    },
    {
      title: "පදනම් පාඨමාලාව | THEORY | 2028 A/L",
      description: "Foundation course for 2028 A/L students. Start your journey with the right fundamentals of Economics.",
      price: 4500,
      teacherName: "Prageeth Lakmal",
      duration: "30 days access",
      order: 2
    },
    {
      title: "ප්‍රවේග කාල ප්‍රස්ථාර (THEORY) | 2027 A/L",
      description: "Velocity-Time Graphs (ප්‍රවේග කාල ප්‍රස්ථාර) module for 2027 A/L students. Comprehensive explanation with exam-style examples.",
      price: 4000,
      teacherName: "Prageeth Lakmal",
      duration: "30 days access",
      order: 3
    }
  ];

  for (const course of courses) {
    await db.insert(premiumCoursesTable).values(course as any);
  }

  console.log("Seeding complete!");
}

seed().catch(console.error);
