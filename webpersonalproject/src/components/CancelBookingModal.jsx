import React from 'react';

export function CancelBookingModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-gray-100 animate-in zoom-in duration-300">
        <div className="text-center">
          {/* Icon Section */}
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-orange-50 mb-6 shadow-inner">
            <span className="text-orange-500 text-4xl font-bold">!</span>
          </div>

          <h3 className="text-2xl font-bold text-gray-900 mb-2">ยืนยันการยกเลิก?</h3>
          <p className="text-gray-500 mb-8 leading-relaxed">
            คุณแน่ใจใช่ไหมที่จะยกเลิกการจองนี้? <br />
            ข้อมูลนี้จะไม่สามารถกู้คืนได้
          </p>

          <div className="flex flex-col gap-3">
            <button
              onClick={onConfirm}
              className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold py-4 rounded-2xl hover:shadow-lg hover:shadow-orange-200 transition-all active:scale-[0.98]"
            >
              ใช่, ฉันต้องการยกเลิก
            </button>
            <button
              onClick={onClose}
              className="w-full bg-gray-100 text-gray-600 font-bold py-4 rounded-2xl hover:bg-gray-200 transition-all"
            >
              กลับไปหน้าเดิม
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}