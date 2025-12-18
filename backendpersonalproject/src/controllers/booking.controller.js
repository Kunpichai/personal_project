import prisma from '../config/prisma.config.js';
import { getUserBookingsHistory } from '../services/booking.service.js';
// import { getBookingDetail } from '../services/booking.service.js';

export const createBooking = async (req, res) => {
  const userId = req.user.id;
  const { date, time, guests, restaurantId, packageId } = req.body;

  // console.log('Received restaurantId:', restaurantId, 'Type:', typeof restaurantId);


  if (!restaurantId || !packageId || !date || !time || !guests) {
    return res.status(400).json({ message: 'Missing required booking details.' });
  }

  try {
    // 2. แก้ไขตรงนี้: ไม่ต้องใช้ .split('-') แล้ว เพราะ Frontend ส่ง ID มาเป็นตัวเลขตรงๆ
    // ตรวจสอบให้แน่ใจว่าเป็นตัวเลข (Integer)
    const packageIdInt = parseInt(packageId);
    const restaurantIdInt = parseInt(restaurantId);

    // 3. ตรวจสอบว่ามี Package นี้จริงหรือไม่
    const selectedPackage = await prisma.package.findUnique({
      where: { id: packageIdInt },
      select: { restaurantId: true }
    });

    if (!selectedPackage) {
      return res.status(404).json({ message: 'Package ID not found.' });
    }

    const bookingResult = await prisma.booking.create({
      data: {
        user: { connect: { id: userId } },
        package: { connect: { id: packageIdInt } },
        restaurant: { connect: { id: selectedPackage.restaurantId } }, // ใช้ restaurantId ที่ผูกกับ package
        date: new Date(date), // แปลง "2023-10-25" เป็น Date Object
        time: time,
        guests: Number(guests), // มั่นใจว่าเป็นตัวเลข
        status: 'Confirmed',
      }
    });
    return res.status(201).json({
      message: 'Booking confirmed successfully!',
      booking: bookingResult
    });

  } catch (error) {
    console.log('Prisma Booking Error:', error);
    return res.status(500).json({
      message: 'Internal server error during booking.',
      details: error.message
    });
  }
};

export const getBookingHistory = async (req, res) => {


  const userId = req.user.id;

  if (!userId) {

    return res.status(401).json({ success: false, message: 'User ID is missing from token.' });
  }

  try {

    const history = await getUserBookingsHistory(userId);


    return res.status(200).json({
      success: true,
      data: history
    });
  } catch (error) {
    console.error('Error fetching booking history:', error);
    return res.status(500).json({
      success: false,
      message: 'เกิดข้อผิดพลาดภายในในการดึงประวัติการจอง',
      error: error.message
    });
  }
}

// ฟังก์ชันสำหรับ Admin ดึงข้อมูลทั้งหมด
export const getAllBookingsForAdmin = async (req, res, next) => {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        user: { // ดึงข้อมูล user ที่สัมพันธ์กับ booking นี้
          select: {
            firstName: true,
            lastName: true,
            email: true,
          }
        },
        // ถ้ามีความสัมพันธ์กับร้านอาหารและแพ็คเกจ ให้ include มาด้วย
        restaurant: true,
        package: true
      },
      orderBy: {
        bookingDate: 'desc' // เรียงจากล่าสุดไปเก่าสุด
      }
    });

    res.status(200).json({ data: bookings });
  } catch (error) {
    next(error);
  }
};

// src/controllers/booking.controller.js

export const deleteBooking = async (req, res) => {
    try {
        const { id } = req.params; // รับ ID จาก URL (/booking/3)
        const userId = req.user.id; // รับ ID ผู้ใช้จาก Token

        // ค้นหาการจองก่อนลบเพื่อความปลอดภัย
        const booking = await prisma.booking.findUnique({
            where: { id: Number(id) }
        });

        if (!booking) {
            return res.status(404).json({ message: "ไม่พบข้อมูลการจองนี้" });
        }

        // ตรวจสอบว่าเป็นเจ้าของรายการจองนี้จริงหรือไม่
        if (booking.userId !== userId) {
            return res.status(403).json({ message: "คุณไม่มีสิทธิ์ลบรายการนี้" });
        }

        // สั่งลบข้อมูล
        await prisma.booking.delete({
            where: { id: Number(id) }
        });

        res.status(200).json({ message: "ลบประวัติการจองสำเร็จ" });
    } catch (error) {
        console.error("Delete Error:", error);
        res.status(500).json({ message: "เกิดข้อผิดพลาดในการลบ", details: error.message });
    }
};

export const updateBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const { date, time, guests } = req.body;
        const userId = req.user.id;

        // ตรวจสอบว่าเป็นเจ้าของและสถานะยังไม่ถูกยกเลิก
        const booking = await prisma.booking.findUnique({ where: { id: Number(id) } });
        
        if (!booking || booking.userId !== userId) {
            return res.status(403).json({ message: "No permission or booking not found" });
        }

        const updated = await prisma.booking.update({
            where: { id: Number(id) },
            data: {
                date: new Date(date),
                time: time,
                guests: Number(guests)
            }
        });

        res.status(200).json({ message: "Update success", data: updated });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};