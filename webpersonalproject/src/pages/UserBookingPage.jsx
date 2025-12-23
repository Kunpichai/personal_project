import { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import useUserStore from "../stores/userStore";
import axios from "axios";
import { toast } from "sonner";
import { ConfirmDeleteModal } from "../components/ConfirmDeleteModal";
import { EditBookingModal } from "../components/EditBookingModal";
import { CancelBookingModal } from "../components/CancelBookingModal";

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
            {/* ยกเลิกbooking  */}
            <CancelBookingModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={() => {
                    handleCancel(selectedBookingId);
                    setIsModalOpen(false);
                }}
            />
            {/* การแก้ไขbooking  */}
            <EditBookingModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                editData={editData}
                setEditData={setEditData}
                onUpdate={handleUpdate}
            />

            {/* การลบประวัติ  */}
            <ConfirmDeleteModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={() => {
                    handleDelete(deleteTargetId);
                    setIsDeleteModalOpen(false);
                }}
                title="ลบประวัติการจอง?"
                description="คุณแน่ใจใช่ไหมที่จะลบข้อมูลนี้ออกจากรายการ?"
            />
        </div>
    );
}



