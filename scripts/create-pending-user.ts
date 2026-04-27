import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = "test.doktor@cerebrovita.com";
  
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    console.log("Bu kullanıcı zaten mevcut:", email);
    return;
  }

  // Şifre: test123456
  const passwordHash = await bcrypt.hash("test123456", 12);

  const user = await prisma.user.create({
    data: {
      name: "Dr. Test Onay Bekleyen",
      email,
      passwordHash,
      role: "DOCTOR",
      specialty: "Test Uzmanlığı",
      isApproved: false, // Onay BEKLIYOR
      emailVerifiedAt: new Date(), // E-posta doğrulanmış kabul ediyoruz ki admin panelinde "Onay Bekleyenler" olarak düşsün
    },
  });

  console.log("✅ Başarıyla onay bekleyen test kullanıcısı oluşturuldu!");
  console.log("-------------------------------------------------");
  console.log("Giriş E-postası :", user.email);
  console.log("Giriş Şifresi   : test123456");
  console.log("Durum           : ONAY BEKLİYOR (Admin onayına kadar videolara giremez)");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
