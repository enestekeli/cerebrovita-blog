import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Tüm kullanıcılar siliniyor...");

  await prisma.auditLog.deleteMany({});
  await prisma.verificationToken.deleteMany({});
  await prisma.passwordResetToken.deleteMany({});
  await prisma.doctorAccessCode.deleteMany({});

  const deleted = await prisma.user.deleteMany({});

  console.log(`${deleted.count} kullanıcı silindi.`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
