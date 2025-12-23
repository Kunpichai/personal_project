import React from 'react';

export function EditBookingModal({ isOpen, onClose, editData, setEditData, onUpdate }) {
  if (!isOpen) return null;

  const timeSlots = [
    '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
    '17:00', '17:30', '18:00', '18:30', '19:00', '19:30',
    '20:00', '20:30'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in zoom-in duration-200 border border-gray-100">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          แก้ไขรายละเอียดการจอง
        </h3>

        <div className="space-y-6">
          {/* ส่วนวันที่ */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2 ml-1">
              วันที่จอง
            </label>
            <input
              type="date"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all bg-gray-50 text-sm"
              value={editData.date}
              onChange={(e) => setEditData({ ...editData, date: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          {/* ส่วนเวลา */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-3 ml-1">
              เลือกเวลาใหม่
            </label>
            <div className="grid grid-cols-4 gap-2 max-h-48 overflow-y-auto p-2 border border-gray-50 rounded-2xl bg-gray-50/50">
              {timeSlots.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setEditData({ ...editData, time: t })}
                  className={`py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                    editData.time === t
                      ? 'bg-orange-500 text-white shadow-lg shadow-orange-200 scale-105'
                      : 'bg-white text-gray-600 border border-gray-100 hover:border-orange-200 hover:bg-orange-50'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* ส่วนจำนวนแขก */}
          <div>
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2 ml-1">
              จำนวนแขก
            </label>
            <div className="relative">
                <input
                type="number"
                min="1"
                max="10"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500 transition-all bg-gray-50 text-sm"
                value={editData.guests}
                onChange={(e) => setEditData({ ...editData, guests: e.target.value })}
                />
                <span className="absolute right-4 top-3 text-gray-400 text-sm pointer-events-none">ท่าน</span>
            </div>
          </div>
        </div>

        {/* ปุ่มกด */}
        <div className="flex flex-col gap-3 mt-8">
          <button
            onClick={onUpdate}
            className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold py-4 rounded-2xl hover:shadow-lg hover:shadow-orange-200 transition-all active:scale-[0.98]"
          >
            บันทึกการเปลี่ยนแปลง
          </button>
          <button
            onClick={onClose}
            className="w-full bg-gray-100 text-gray-600 font-bold py-4 rounded-2xl hover:bg-gray-200 transition-colors"
          >
            ยกเลิก
          </button>
        </div>
      </div>
    </div>
  );
}