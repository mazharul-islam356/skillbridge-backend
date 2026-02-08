import { prisma } from "./lib/prisma";
import app from "./app";

async function server() {
  const PORT = process.env.PORT || 5000;

  try {
    await prisma.$disconnect();
  } catch (error) {
    console.log(error);
    await prisma.$disconnect();
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`Server is running in ${PORT}`);
  });
}

server();
