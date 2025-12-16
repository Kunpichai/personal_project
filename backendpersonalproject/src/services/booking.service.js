import { PrismaClient } from "../generated/prisma/client.js";

const prisma = new PrismaClient()
    
export async function getBookingDetail(bookingId) {
        try{
            const booking = await prisma.booking.findUnique({
                where: {
                    id: bookingId, 
                },
                include: {
                    package: {
                        select:{
                            name: true,
                            price: true,
                            restaurant: {   
                                select: {
                                    name: true,
                                    address: true,
                                },
                            },
                        },
                    },
                    user: { 
                        select: { 
                            firstName: true, 
                            lastName: true,
                            mobile: true,
                        },
                    },
                },
            })
            if (!booking) {
             return { error: 'Booking not found' };
            }
            const result = {
                firstName: booking.user.firstName,
                lastName: booking.user.lastName,
                bookingId: booking.id,
                bookingDate: booking.bookingDate,
                packageName: booking.package.name,
                packagePrice: booking.package.price,
                restaurantName: booking.package.restaurant.name,
                restaurantAddress: booking.package.restaurant.address,
            };

                return result;

        } catch (e) {
            console.error("Error fetching booking details:", e);
            throw new Error("Failed to retrieve booking information.");
    } 
    }



    // export const getBookingHistory = async (req,res) => {
    // const userId = req.user.id;

    // if(!userId) {
    //     return res.status(401).json({success: false, message: 'กรุณาเข้าสู่ระบบ'});
    // }
    //  try{
    //         const historyList = await getUserBookingsHistory(userId);

    //         if (historyList.length === 0) {
            
    //         return res.status(200).json({ 
    //             success: true, 
    //             message: 'ไม่พบรายการจองในประวัติ',
    //             data: []
    //         });
    //     }
    //     return res.status(200).json({
    //         success: true,
    //         data: historyList
    //     });

//         } catch(error) {
//             console.error("Error in getBookingHistory controller:", error.message);

//             return res.status(500).json({ 
//             success: false, 
//             message: 'เกิดข้อผิดพลาดในการดึงประวัติการจอง',
//             error: error.message 
//         });
//         }
// }


export async function getUserBookingsHistory(userId) {
    try {
        const history = await prisma.booking.findMany({
            where: {
                userId: userId,
            },
            select: { 
                id: true,
                date: true,
                time: true,
                guests: true,
                status: true,
                package: {
                    select: {
                        name: true,
                        price: true,
                        restaurant: {
                            select: {
                                name: true
                            }
                        }
                    }
                }
            },
            orderBy: {
                date: 'desc',
            }
        });
        
        return history.map(booking => ({
            bookingId: booking.id,
            bookingDate: booking.date,
            bookingTime: booking.time,
            guests: booking.guests,
            status: booking.status,
            packageName: booking.package.name,
            packagePrice: booking.package.price,
            restaurantName: booking.package.restaurant.name
        }));

    } catch (e) {
        console.error("Error fetching user bookings:", e);
        throw new Error("Failed to retrieve booking history from database.");
    }
}

