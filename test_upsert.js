const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const testBody = {
    siteName: "Tinta Tutur Test",
    slogan: "Test Slogan",
    logo: "https://test.com/logo.png",
    description: "Test description",
    email: "test@test.com",
    phone: "123"
  };

  try {
    const config = await prisma.cmsConfig.upsert({
      where: { key: 'site_settings' },
      update: { value: testBody },
      create: { key: 'site_settings', value: testBody },
    });
    console.log('Upsert successful:', config.key);
  } catch (err) {
    console.error('Upsert failed:', err.message);
  }
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
