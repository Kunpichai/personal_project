// components/ConfirmDeleteModal.jsx
export function ConfirmDeleteModal({ isOpen, onClose, onConfirm, title, description }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-[2px] p-4">
      <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl border border-gray-100 animate-in zoom-in duration-200">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-50 mb-4">
            <span className="text-red-500 text-3xl font-bold">!</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">{title || 'ยืนยันการลบ?'}</h3>
          <p className="text-gray-500 mb-6">{description || 'การกระทำนี้ไม่สามารถย้อนกลับได้'}</p>
          <div className="flex flex-col gap-3">
            <button
              onClick={onConfirm}
              className="w-full bg-gray-800 text-white font-bold py-3 rounded-xl hover:bg-black transition-colors shadow-lg"
            >
              ยืนยันการลบ
            </button>
            <button
              onClick={onClose}
              className="w-full bg-gray-100 text-gray-600 font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors"
            >
              ยกเลิก
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}