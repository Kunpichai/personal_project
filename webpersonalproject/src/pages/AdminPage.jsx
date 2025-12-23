import { useEffect, useState } from "react";
import axios from "axios";
import useUserStore from "../stores/userStore";
import { toast } from "sonner";
import { CancelBookingModal } from "../components/CancelBookingModal"; // <--- Import Component ที่เราแยกไว้

export default function AdminPage() {
    const [allBookings, setAllBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const accessToken = useUserStore((state) => state.accessToken);

    // --- State สำหรับ Modal ---
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedBookingId, setSelectedBookingId] = useState(null);

    // --- State สำหรับการ Filter และ Search ---
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("ALL");

    const fetchAllBookings = async () => {
        try {
            setLoading(true);
            const resp = await axios.get("http://localhost:8888/api/v1/admin/bookings", {
                headers: { Authorization: `Bearer ${accessToken}` }
            });
            setAllBookings(resp.data.data);
        } catch (err) {
            toast.error("ดึงข้อมูลล้มเหลว: " + err.response?.data?.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (accessToken) fetchAllBookings();
    }, [accessToken]);

    const filteredBookings = allBookings.filter((booking) => {
        const fullName = `${booking.user?.firstName} ${booking.user?.lastName}`.toLowerCase();
        const matchesSearch = fullName.includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === "ALL" || booking.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    // ฟังก์ชันสำหรับเปิด Modal ยืนยัน
    const openCancelModal = (id) => {
        setSelectedBookingId(id);
        setIsModalOpen(true);
    };

    // ฟังก์ชันที่ทำงานหลังจากกดยืนยันใน Modal
    const handleConfirmCancel = async () => {
        try {
            await axios.patch(`http://localhost:8888/api/v1/admin/booking/${selectedBookingId}`,
                { status: 'Cancelled' },
                { headers: { Authorization: `Bearer ${accessToken}` } }
            );
            toast.success(`ยกเลิกการจองเรียบร้อยแล้ว`);
            fetchAllBookings();
        } catch (err) {
            toast.error("อัปเดตไม่สำเร็จ");
        } finally {
            setIsModalOpen(false);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="text-orange-500 font-bold animate-pulse text-xl">กำลังจัดการข้อมูล...</div>
        </div>
    );

    return (
        <div className="container mx-auto p-6 min-h-screen">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b-4 border-orange-500 pb-2 inline-block">
                ระบบจัดการการจอง (Admin)
            </h1>

            {/* ส่วนของ Filter และ Search */}
            <div className="flex flex-col md:flex-row gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex-1">
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">ค้นหาชื่อลูกค้า</label>
                    <input
                        type="text"
                        placeholder="พิมพ์ชื่อหรือนามสกุล..."
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="w-full md:w-48">
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">สถานะการจอง</label>
                    <select
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none transition-all cursor-pointer"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="ALL">ALL</option>
                        <option value="Confirmed">สำเร็จ (Confirmed)</option>
                        <option value="Cancelled">ยกเลิก (Cancelled)</option>
                    </select>
                </div>
            </div>

            {/* ตารางแสดงข้อมูล */}
            <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-200 overflow-x-auto">
                <table className="min-w-full">
                    <thead>
                        <tr className="bg-gradient-to-r from-orange-500 to-red-600 text-white">
                            <th className="px-6 py-4 text-left font-semibold uppercase text-xs tracking-wider">ลูกค้า</th>
                            <th className="px-6 py-4 text-left font-semibold uppercase text-xs tracking-wider">ร้านอาหาร & แพ็คเกจ</th>
                            <th className="px-6 py-4 text-left font-semibold uppercase text-xs tracking-wider">วันที่ & เวลาจอง</th>
                            <th className="px-6 py-4 text-center font-semibold uppercase text-xs tracking-wider">สถานะ</th>
                            <th className="px-6 py-4 text-center font-semibold uppercase text-xs tracking-wider">จัดการ</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredBookings.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="px-6 py-20 text-center text-gray-400 font-medium">
                                    ไม่พบข้อมูลที่ตรงตามเงื่อนไข
                                </td>
                            </tr>
                        ) : (
                            filteredBookings.map((booking, index) => (
                                <tr key={booking.id || index} className="hover:bg-orange-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-gray-800">{booking.user?.firstName} {booking.user?.lastName}</div>
                                        <div className="text-xs text-gray-500 font-medium">{booking.user?.email}</div>
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        <div className="text-gray-700 font-bold">{booking.restaurant?.name}</div>
                                        <div className="text-orange-600 text-xs font-semibold">{booking.package?.name}</div>
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        <div className="flex flex-col">
                                            <span className="text-gray-700 font-medium">
                                                {booking.date ? new Date(booking.date).toLocaleDateString('th-TH', {
                                                    year: 'numeric', month: 'short', day: 'numeric'
                                                }) : "-"}
                                            </span>
                                            <span className="text-orange-600 font-bold text-xs mt-0.5">
                                                เวลา: {booking.time || "N/A"} น.
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                            booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                        }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-center">
                                            {booking.status === 'Confirmed' ? (
                                                <button
                                                    onClick={() => openCancelModal(booking.id || booking.bookingId)}
                                                    className="bg-red-50 text-red-500 border border-red-100 px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-red-500 hover:text-white transition-all active:scale-90 shadow-sm"
                                                >
                                                    ยกเลิกการจอง
                                                </button>
                                            ) : (
                                                <span className="text-gray-300 text-xs font-medium italic">ดำเนินการแล้ว</span>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* --- CancelBookingModal --- */}
            <CancelBookingModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleConfirmCancel}
            />
        </div>
    );
}