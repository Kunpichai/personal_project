import { useEffect, useState } from "react";
import axios from "axios";
import useUserStore from "../stores/userStore";
import { toast } from "sonner";

export default function AdminPage() {
    const [allBookings, setAllBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const accessToken = useUserStore((state) => state.accessToken);

    // --- State สำหรับการ Filter และ Search ---
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("ALL");

    const fetchAllBookings = async () => {
        try {
            setLoading(true);
            // 1. ดึง Token จาก Store
            const accessToken = useUserStore.getState().accessToken;

            // 2. ยิง API ไปยัง Endpoint ที่เราสร้างไว้ใน Backend
            const resp = await axios.get("http://localhost:8888/api/v1/admin/bookings", {
                headers: {
                    Authorization: `Bearer ${accessToken}` // ส่ง Token ไปยืนยันตัวตน
                }
            });

            // 3. เก็บข้อมูลที่ได้ลงใน State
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

    // --- Logic การกรองข้อมูล (Client-side Filtering) ---
    const filteredBookings = allBookings.filter((booking) => {
        const fullName = `${booking.user?.firstName} ${booking.user?.lastName}`.toLowerCase();
        const matchesSearch = fullName.includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === "ALL" || booking.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    const handleUpdateStatus = async (bookingId, newStatus) => {

        //Check รหัสการจอง
        if (!bookingId) {
            toast.error("ไม่พบรหัสการจอง");
            return;
        }
        try {
            await axios.patch(`http://localhost:8888/api/v1/admin/booking/${bookingId}`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${accessToken}` } }
            );
            toast.success(`เปลี่ยนสถานะเป็น ${newStatus} แล้ว`);
            fetchAllBookings();
        } catch (err) {
            toast.error("อัปเดตไม่สำเร็จ");
        }
    };

    if (loading) return <div className="p-10 text-center text-orange-500 font-bold">กำลังจัดการข้อมูล...</div>;

    return (
        <div className="container mx-auto p-6 min-h-screen">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b-4 border-orange-500 pb-2 inline-block">
                ระบบจัดการการจอง (Admin)
            </h1>

            {/* --- ส่วนของ Filter และ Search --- */}
            <div className="flex flex-col md:flex-row gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex-1">
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">ค้นหาชื่อลูกค้า</label>
                    <input
                        type="text"
                        placeholder="พิมพ์ชื่อหรือนามสกุล..."
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="w-full md:w-48">
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">สถานะการจอง</label>
                    <select
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="ALL">ALL</option>
                        <option value="Confirmed">สำเร็จ (Confirmed)</option>
                        <option value="Cancelled">ยกเลิก (Cancelled)</option>
                    </select>
                </div>
            </div>

            {/* --- ตารางแสดงข้อมูล --- */}
            <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-200">
                <table className="min-w-full">
                    <thead>
                        <tr className="bg-orange-500 text-white">
                            <th className="px-6 py-4 text-left font-semibold uppercase text-sm">ลูกค้า</th>
                            <th className="px-6 py-4 text-left font-semibold uppercase text-sm">ร้านอาหาร & แพ็คเกจ</th>
                            <th className="px-6 py-4 text-left font-semibold uppercase text-sm">วันที่ & เวลาจอง</th>
                            <th className="px-6 py-4 text-center font-semibold uppercase text-sm">สถานะ</th>
                            <th className="px-6 py-4 text-center font-semibold uppercase text-sm">จัดการ</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredBookings.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="px-6 py-10 text-center text-gray-400">
                                    ไม่พบข้อมูลที่ตรงตามเงื่อนไข
                                </td>
                            </tr>
                        ) : (
                            filteredBookings.map((booking) => (
                                <tr key={booking.id || booking.bookingId || index} className="hover:bg-orange-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-gray-800">{booking.user?.firstName} {booking.user?.lastName}</div>
                                        <div className="text-xs text-gray-500">{booking.user?.email}</div>
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        <div className="text-gray-700 font-medium">{booking.restaurant?.name}</div>
                                        <div className="text-orange-600 text-xs">{booking.package?.name}</div>
                                    </td>
                                    <td className="px-6 py-4 text-sm ">
                                        <div className="flex flex-col text-sm">
                                            {/* แสดงวันที่ */}
                                            <span className="text-gray-700 font-medium">
                                                {booking.date
                                                    ? new Date(booking.date).toLocaleDateString('th-TH', {
                                                        year: 'numeric',
                                                        month: 'short',
                                                        day: 'numeric'
                                                    })
                                                    : "ไม่มีข้อมูลวันที่"}
                                            </span>
                                            {/* แสดงเวลา (ตัวอักษรสีส้มเน้นให้ Admin เห็นง่าย) */}
                                            <span className="text-orange-600 font-bold text-xs mt-1">
                                                เวลา: {booking.time || "ไม่ได้ระบุ"} น.
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex justify-center gap-3">
                                            {booking.status === 'Confirmed' && (
                                                <>
                                                    <button
                                                        onClick={() => handleUpdateStatus(booking.id || booking.bookingId, 'Cancelled')}
                                                        className="bg-red-500 text-white px-3 py-1 rounded shadow hover:bg-red-600 text-xs transition-transform active:scale-95"
                                                    >
                                                        ยกเลิก
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}