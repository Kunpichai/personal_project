import prisma from "../config/prisma.config.js";

export const getRestaurants = async (req, res, next) => {
  try {
    const restaurants = await prisma.restaurant.findMany({
      include: {
        packages: true, // ถ้าคุณมีความสัมพันธ์ (Relation) กับตาราง package
      }
    });
    res.status(200).json({ data: restaurants });
  } catch (error) {
    next(error);
  }
};

export const getRestaurantById = async (req, res, next) => {
  try {
    const { id } = req.params; // รับค่า id จาก URL

    const restaurant = await prisma.restaurant.findUnique({
      where: {
        id: Number(id) // ต้องแปลงเป็น Number เพราะ Prisma ใช้ Int
      },
      include: {
        packages: true // ดึงข้อมูลแพ็คเกจของร้านนั้นออกมาด้วย
      }
    });

    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    res.status(200).json({ data: restaurant });
  } catch (error) {
    next(error);
  }
};