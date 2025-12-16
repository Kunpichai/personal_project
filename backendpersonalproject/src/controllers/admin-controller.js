import prisma from "../config/prisma.config.js";


export const getAllBookings = async (req, res, next) => {
    try {
        // ดึงข้อมูลการจองทั้งหมด
        const bookings = await prisma.booking.findMany({
            include: {
                // ดึงข้อมูลผู้ใช้งานที่สัมพันธ์กับ booking นั้นๆ
                user: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                        mobile: true
                    }
                },
                // ถ้าอยากเห็นชื่อร้านอาหารและชื่อแพ็คเกจด้วย ต้อง include มาด้วย
                restaurant: {
                    select: {
                        name: true
                    }
                },
                package: {
                    select: {
                        name: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc' // เรียงจากรายการล่าสุดขึ้นก่อน
            }
        });

        // ส่งข้อมูลกลับไปให้ Frontend
        res.status(200).json({ 
            message: "Get all bookings success",
            data: bookings 
        });
    } catch (error) {
        // ส่ง Error ไปที่ Middleware จัดการ Error
        next(error);
    }
};

export const updateBookingStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const updatedBooking = await prisma.booking.update({
            where: { id: Number(id) },
            data: { status: status }
        });

        res.status(200).json({ 
            message: "Update status success",
            data: updatedBooking
        });
    } catch (error) {
        next(error);
    }
};