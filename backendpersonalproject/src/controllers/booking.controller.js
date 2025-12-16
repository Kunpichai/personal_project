import prisma from '../config/prisma.config.js';
import { getUserBookingsHistory } from '../services/booking.service.js';
// import { getBookingDetail } from '../services/booking.service.js';

export const createBooking = async (req, res) => {

    const userId = req.user.id; 
    const { restaurantId, packageId , date, time, guests } = req.body;
    
    // console.log('Received restaurantId:', restaurantId, 'Type:', typeof restaurantId);
    

    if (!restaurantId || !packageId || !date || !time || !guests) {
        return res.status(400).json({ message: 'Missing required booking details.' });
    }

    
    const packageIdString = packageId;
    const packageIdInt = parseInt(packageId.split('-')[1]);
    

    try{
        const selectedPackage = await prisma.package.findUnique({
            where: { id: packageIdInt },
            select: { restaurantId: true } //ดึงมาเฉพาะ restaurantId
        });

        if (!selectedPackage) {
            return res.status(404).json({ message: 'Package ID not found.' });
        }

        const correctRestaurantId = selectedPackage.restaurantId;

        const bookingResult = await prisma.booking.create({
        data: {
            user : { connect: {id: userId} },
            package : { connect : { id: packageIdInt} },
            restaurant: { connect : { id: correctRestaurantId } },
            date : new Date(date),
            time: time,
            guests: guests,
            status: 'Confirmed',
        }
    });

    return res.status(201).json({
        message: 'Booking confirmed successfully!',
        booking: bookingResult
    });

} catch (error) {
    console.log('Prisma Booking Error:', error);

    if (error.code === 'P2025' || error.name === 'PrismaClientValidationError')
        return res.status(400).json({ 
                message: 'Invalid input data or Foreign Key ID not found.',
                details: error.message
            });
            return res.status(500).json({ 
            message: 'Internal server error during booking.',
            details: error.message
        });
}
};

export const getBookingHistory = async (req,res) => {
    
    
    const userId = req.user.id;

    if (!userId) {
     
     return res.status(401).json({ success: false, message: 'User ID is missing from token.' });
    }

    try{
    
    const history = await getUserBookingsHistory(userId); 
       

    return res.status(200).json({
    success: true,
    data: history
    });
    }catch (error) {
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