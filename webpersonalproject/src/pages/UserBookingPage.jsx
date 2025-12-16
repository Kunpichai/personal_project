import { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import useUserStore from "../stores/userStore";
import axios from "axios";

export default function MyBookingPage() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedBookingId, setSelectedBookingId] = useState(null);

    const fetchBookings = async () => {
        try {
            const token = useUserStore.getState().accessToken;
            console.log("Token value before fetch:", token);
            if (!token) {
                throw new Error("Authorization token is missing. Please sign in.");
            }

            setLoading(true);
            setError(null);
            const resp = await axios.get("http://localhost:8888/api/v1/booking/history", {
                headers: { 'Authorization': `Bearer ${token}` }
            })
            setBookings(resp.data.data)

        } catch (err) {
            console.log('err', err)
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const openCancelModal = (id) => {
        setSelectedBookingId(id);
        setIsModalOpen(true);
    };

    const handleCancel = async (bookingId) => {
        try {
            const token = useUserStore.getState().accessToken;
            // ในที่นี้อ้างอิงตาม API ที่คุณมีอยู่
            await axios.patch(`http://localhost:8888/api/v1/admin/booking/${bookingId}`,
                { status: 'CANCELLED' },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            await fetchBookings();

            setIsModalOpen(false);

            toast.success("ยกเลิกการจองสำเร็จ");
        } catch (err) {
            console.error(err);
            // toast.error("ไม่สามารถยกเลิกการจองได้: " + (err.response?.data?.message || "เกิดข้อผิดพลาด"));
        }
    };

    if (loading) {
        return <div style={{ padding: '20px' }}> กำลังโหลดประวัติการจองของคุณ...</div>;
    }

    if (error) {
        return <div style={{ padding: '20px', color: 'red' }}> ข้อผิดพลาดในการดึงข้อมูล: {error}</div>;
    }
    return (
        <div className="container mx-auto p-6 min-h-screen">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b-4 border-orange-500 pb-2 inline-block">
                ประวัติการจองของฉัน
            </h1>

            {bookings.length === 0 ? (
                <div className="bg-white shadow-md rounded-2xl p-10 text-center text-gray-500 border border-gray-100">
                    <p className="text-lg">ขณะนี้คุณยังไม่มีรายการจอง</p>
                    <button className="mt-4 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition">
                        ไปจองร้านอาหารเลย
                    </button>
                </div>
            ) : (
                <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-200">
                    <table className="min-w-full">
                        <thead>
                            <tr className="bg-orange-500 text-white">
                                <th className="px-6 py-4 text-left font-semibold uppercase text-sm">วันที่จอง</th>
                                <th className="px-6 py-4 text-left font-semibold uppercase text-sm">ร้านอาหาร & แพ็คเกจ</th>
                                <th className="px-6 py-4 text-center font-semibold uppercase text-sm">จำนวนแขก</th>
                                <th className="px-6 py-4 text-center font-semibold uppercase text-sm">สถานะ</th>
                                <th className="px-6 py-4 text-center font-semibold uppercase text-sm">การจัดการ</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {bookings.map((booking, index) => (
                                <tr key={booking.id || booking.bookingId || index} className="hover:bg-orange-50 transition-colors">
                                    <td className="px-6 py-4 text-sm text-gray-600 font-medium">
                                        {booking.date || booking.bookingDate
                                            ? new Date(booking.date || booking.bookingDate).toLocaleDateString('th-TH', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })
                                            : "ไม่ระบุวันที่"}
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        <div className="text-gray-800 font-bold">
                                            {booking.restaurant?.name || booking.restaurantName}
                                        </div>
                                        <div className="text-orange-600 text-xs">
                                            {booking.package?.name || booking.packageName}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center text-gray-700">
                                        {booking.guests} ท่าน
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold shadow-sm ${booking.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                                            booking.status === 'SUCCESS' || booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                                                'bg-red-100 text-red-700'
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {/* ผู้ใช้สามารถยกเลิกได้เฉพาะรายการที่ยังไม่สำเร็จหรือกำลังรออยู่ */}
                                        {(booking.status === 'Confirmed') ? (
                                            <button
                                                onClick={() => openCancelModal(booking.id || booking.bookingId)}
                                                className="bg-red-50 text-red-600 px-3 py-1 rounded-lg border border-red-200 hover:bg-red-600 hover:text-white transition-all text-xs font-bold shadow-sm"
                                            >
                                                ยกเลิกการจอง
                                            </button>
                                        ) : (
                                            <span className="text-gray-400 text-xs italic">-</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            {/* --- Custom Modal UI --- */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/10 backdrop-blur-[2px] p-4">
                    <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl transform transition-all scale-100">
                        <div className="text-center">
                            {/* ไอคอนเตือนแบบวาดเองด้วย SVG */}
                            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-orange-100 mb-4">
                                <span className="text-orange-600 text-3xl font-bold">!</span>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-2">ยืนยันการยกเลิก?</h3>
                            <p className="text-gray-500 mb-6">คุณแน่ใจใช่ไหมที่จะยกเลิกการจองนี้? ข้อมูลนี้จะไม่สามารถกู้คืนได้</p>

                            <div className="flex flex-col gap-3">
                                <button
                                    onClick={() => {
                                        handleCancel(selectedBookingId);
                                        setIsModalOpen(false);
                                    }}
                                    className="w-full bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-colors shadow-lg shadow-orange-200"
                                >
                                    ใช่, ฉันต้องการยกเลิก
                                </button>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="w-full bg-gray-100 text-gray-600 font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors"
                                >
                                    กลับไปหน้าเดิม
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}



