"use client";

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteModal({ isOpen, onClose, onConfirm }: DeleteModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-[#555555] w-full max-w-[400px] rounded-[30px] p-8 md:p-10 shadow-2xl">
        <h3 className="text-center text-white font-bold text-lg mb-10 leading-relaxed">
          Yakin Ingin Menghapus Menu ini?
        </h3>
        
        <div className="flex gap-4">
          <button 
            onClick={onConfirm}
            className="flex-1 border-2 border-[#F37021] text-[#F37021] py-3 rounded-xl font-bold hover:bg-white/10 transition-all"
          >
            Hapus
          </button>
          <button 
            onClick={onClose}
            className="flex-1 bg-[#F37021] text-white py-3 rounded-xl font-bold hover:bg-orange-600 transition-all shadow-lg"
          >
            Batal
          </button>
        </div>
      </div>
    </div>
  );
}