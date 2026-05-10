import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./src/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // ) ساخت یک کاربر جدید
  const created = await prisma.user.create({
    data: {
      email: "zahra@example.com",
      name: "Zahra",
    },
  });
  console.log("Created user:", created);

  // 2) خواندن همه کاربران
  const allUsers = await prisma.user.findMany();
  console.log("All users:", allUsers);
}

main()
  .catch((err) => {
    console.error(err);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
