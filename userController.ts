import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const createUser = async (req, res) => {
  const { name, email, password, location } = req.body;
  try {
    const user = await prisma.user.create({
      data: { name, email, password, location },
    });
    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
