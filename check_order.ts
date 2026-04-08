import { prisma } from "./src/lib/prisma";

async function check() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5
  });
  console.log("Recent Orders in DB:");
  orders.forEach(o => {
    console.log(`- ${o.orderNumber}: status=${o.status}, userId=${o.userId}, total=${o.total}`);
  });
}

check();
