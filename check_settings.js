const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const config = await prisma.cmsConfig.findUnique({
    where: { key: 'site_settings' }
  });
  console.log('Current settings:', JSON.stringify(config, null, 2));
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
