import { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import useUserStore from "../stores/userStore";
import axios from "axios";
import { toast } from "sonner";

export default function MyBookingPage() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedBookingId, setSelectedBookingId] = useState(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [deleteTargetId, setDeleteTargetId] = useState(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editData, setEditData] = useState({ id: null, date: '', time: '', guests: 2 });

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

    const openDeleteModal = (id) => {
        setDeleteTargetId(id);
        setIsDeleteModalOpen(true);
    };

    const handleCancel = async (bookingId) => {
        try {
            const token = useUserStore.getState().accessToken;
            // ในที่นี้อ้างอิงตาม API ที่คุณมีอยู่
            await axios.patch(`http://localhost:8888/api/v1/admin/booking/${bookingId}`,
                { status: 'Cancelled' },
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

    const handleDelete = async (bookingId) => {
        try {
            const token = useUserStore.getState().accessToken;
            await axios.delete(`http://localhost:8888/api/v1/booking/${bookingId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            toast.success("ลบประวัติสำเร็จ");
            await fetchBookings();
        } catch (err) {
            console.error(err);
            toast.error("ไม่สามารถลบข้อมูลได้");
        }
    };

    // --- ฟังก์ชันเปิด Modal พร้อมใส่ข้อมูลเดิมลงไป ---
    const openEditModal = (booking) => {
        const bookingDate = booking.date || booking.bookingDate;

        console.log("ข้อมูลการจองที่กดแก้ไข:", booking);

        const actualId = booking.id || booking._id || booking.bookingId;

        if (!actualId) {
            toast.error("Error: ไม่พบ ID ในข้อมูลการจองนี้");
            return;
        }

        setEditData({
            id: actualId,
            date: bookingDate ? new Date(bookingDate).toISOString().split('T')[0] : '', // แปลงเป็น YYYY-MM-DD
            time: booking.time,
            guests: booking.guests || 2
        });
        setIsEditModalOpen(true);
    };

    // --- ฟังก์ชันส่งข้อมูลแก้ไขไป Backend ---
    const handleUpdate = async () => {
        try {

            if (!editData.id) {
                toast.error("ไม่พบรหัสการจอง (ID is undefined)");
                return;
            }

            const token = useUserStore.getState().accessToken;

            await axios.patch(`http://localhost:8888/api/v1/booking/${editData.id}`,
                { date: editData.date, time: editData.time, guests: Number(editData.guests) },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success("แก้ไขข้อมูลการจองเรียบร้อย");
            setIsEditModalOpen(false);
            fetchBookings(); // โหลดข้อมูลใหม่
        } catch (err) {
            toast.error("ไม่สามารถแก้ไขข้อมูลได้");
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
                    <Link to="/restaurant">
                        <button
                            className="mt-4 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition"
                        >
                            ไปจองร้านอาหารเลย
                        </button>
                    </Link>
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
                                        <div className="flex flex-col">
                                            <span>
                                                {booking.date || booking.bookingDate
                                                    ? new Date(booking.date || booking.bookingDate).toLocaleDateString('th-TH', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })
                                                    : "ไม่ระบุวันที่"}
                                            </span>
                                            {/* เพิ่มส่วนแสดงเวลาด้านล่างวันที่ */}
                                            <span className="text-orange-600 font-bold text-sm mt-1">
                                                 เวลา: {booking.time || booking.bookingTime || "ไม่ได้ระบุเวลา"} น.
                                            </span>
                                        </div>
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
                                        {booking.status === 'Confirmed' && (
                                            <div className="flex gap-2 justify-center">
                                                <button
                                                    onClick={() => openEditModal(booking)}
                                                    className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg border border-blue-200 hover:bg-blue-600 hover:text-white transition-all text-xs font-bold shadow-sm"
                                                >
                                                    แก้ไข
                                                </button>
                                                <button
                                                    onClick={() => openCancelModal(booking.id || booking.bookingId)}
                                                    className="bg-red-50 text-red-600 px-3 py-1 rounded-lg border border-red-200 hover:bg-red-600 hover:text-white transition-all text-xs font-bold shadow-sm"
                                                >
                                                    ยกเลิก
                                                </button>
                                            </div>
                                        )}

                                        {/* ถ้าสถานะเป็น Cancelled ให้แสดงปุ่ม ลบประวัติ */}
                                        {booking.status === 'Cancelled' && (
                                            <button
                                                onClick={() => openDeleteModal(booking.id || booking.bookingId)}
                                                className="bg-gray-50 text-gray-600 px-3 py-1 rounded-lg border border-gray-200 hover:bg-gray-800 hover:text-white transition-all text-xs font-bold shadow-sm"
                                            >
                                                ลบประวัติการจอง
                                            </button>
                                        )}

                                        {/* กรณีสถานะอื่นๆ (ถ้ามี) */}
                                        {booking.status !== 'Confirmed' && booking.status !== 'Cancelled' && (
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

            {/* --- Custom Modal สำหรับการลบประวัติ --- */}
            {isDeleteModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/10 backdrop-blur-[2px] p-4">
                    <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl border border-gray-100 transform transition-all scale-100">
                        <div className="text-center">
                            {/* ไอคอนถังขยะหรือเครื่องหมายแจ้งเตือนสีเทา/แดง */}
                            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-50 mb-4">
                                <span className="text-red-500 text-3xl font-bold">!</span>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-2">ลบประวัติการจอง?</h3>
                            <p className="text-gray-500 mb-6">คุณแน่ใจใช่ไหมที่จะลบข้อมูลนี้ออกจากรายการ? การกระทำนี้ไม่สามารถย้อนกลับได้</p>

                            <div className="flex flex-col gap-3">
                                <button
                                    onClick={() => {
                                        handleDelete(deleteTargetId);
                                        setIsDeleteModalOpen(false);
                                    }}
                                    className="w-full bg-gray-800 text-white font-bold py-3 rounded-xl hover:bg-black transition-colors shadow-lg"
                                >
                                    ยืนยันการลบ
                                </button>
                                <button
                                    onClick={() => setIsDeleteModalOpen(false)}
                                    className="w-full bg-gray-100 text-gray-600 font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors"
                                >
                                    ยกเลิก
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {isEditModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">แก้ไขรายละเอียดการจอง</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">วันที่</label>
                                <input
                                    type="date"
                                    className="w-full border rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-orange-500"
                                    value={editData.date}
                                    onChange={(e) => setEditData({ ...editData, date: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-3">เลือกเวลาใหม่</label>
                                <div className="grid grid-cols-4 gap-2 max-h-40 overflow-y-auto p-1 border border-gray-100 rounded-xl">
                                    {[
                                        '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
                                        '17:00', '17:30', '18:00', '18:30', '19:00', '19:30',
                                        '20:00', '20:30'
                                    ].map((t) => (
                                        <button
                                            key={t}
                                            type="button" // ระบุเป็น button เพื่อไม่ให้กดแล้วไป trigger submit ของฟอร์ม
                                            onClick={() => setEditData({ ...editData, time: t })}
                                            className={`py-2 rounded-lg text-xs font-bold transition-all duration-200 ${
                                                editData.time === t
                                                ? 'bg-orange-500 text-white shadow-md shadow-orange-200 scale-105'
                                                : 'bg-gray-50 text-gray-600 hover:bg-orange-100 hover:text-orange-600'
                                                }`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">จำนวนแขก</label>
                                <input
                                    type="number" min="1" max="10"
                                    className="w-full border rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-orange-500"
                                    value={editData.guests}
                                    onChange={(e) => setEditData({ ...editData, guests: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="flex gap-3 mt-8">
                            <button
                                onClick={handleUpdate}
                                className="flex-1 bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-colors"
                            >
                                บันทึกการเปลี่ยนแปลง
                            </button>
                            <button
                                onClick={() => setIsEditModalOpen(false)}
                                className="flex-1 bg-gray-100 text-gray-600 font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors"
                            >
                                ยกเลิก
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}



