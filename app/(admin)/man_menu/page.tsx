"use client";

import { useState } from "react"; //
import Sidebar from "@/component/sidebar";
import { BellIcon, SearchIcon } from "@/component/icon";
import Image from "next/image";
import { ClipboardList, Edit, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import DeleteModal from "@/component/DeleteModal"; //

export default function ManajemenMenuPage() {
  // State untuk mengontrol munculnya pop-up konfirmasi hapus
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const menus = Array(12).fill({
    nama: "Paket 1",
    kategori: "Makanan",
    deskripsi: "Nasi, Ayam geprek, Sambal, Lalapan & Teh manis",
    harga: "Rp. 25.000",
    stok: 20,
    gambar: "/bg-login.png" 
  });

  return (
    <main className="min-h-screen bg-white relative">
      {/* HEADER */}
      <div className="flex w-full items-center justify-between px-4 py-4 bg-white">
        <div className="flex items-center gap-4">
          <Sidebar />
          <h1 className="text-xl font-semibold text-gray-800">Manajemen Menu</h1>
        </div>

        <div className="relative w-1/3">
          <input
            type="text"
            className="w-full rounded-full border border-gray-300 py-2 pl-10 pr-4 outline-none focus:ring-1 focus:ring-orange-500"
            placeholder="Search"
          />
          <div className="absolute inset-y-0 left-3 flex items-center text-gray-400">
            <SearchIcon />
          </div>
        </div>

        <div className="flex items-center gap-6 pr-4">
          <BellIcon />
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-gray-200">
              <Image src="/bg-login.png" alt="profile" fill className="object-cover" />
            </div>
            <span className="text-sm font-medium text-gray-700">Adelia maulidiya sari</span>
          </div>
        </div>
      </div>

      {/* CONTENT AREA (ORANGE) */}
      <section 
        className="min-h-[calc(100vh-80px)] bg-[#F37021] px-8 pt-15 pb-20 relative"
        style={{ 
          backgroundImage: "url(/bg-top-dashboard.svg)", 
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100% auto',
          backgroundPosition: 'center -100px' // Nilai ini menaikkan posisi wave agar lebih rapi
        }}
      >
        {/* FILTER AREA */}
        <div className="flex items-center gap-6 mb-8 mt-4 text-white">
          <div className="flex items-center gap-2">
            <span className="font-medium text-sm">Kategori</span>
            <select className="bg-white text-gray-800 rounded-lg px-4 py-1 text-sm outline-none border-none">
              <option>Semua</option>
              <option>Makanan</option>
              <option>Minuman</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium text-sm">Nama Menu :</span>
            <input 
              type="text" 
              placeholder="Nama" 
              className="bg-white text-gray-800 rounded-lg px-4 py-1 text-sm outline-none w-32"
            />
          </div>
        </div>

        {/* MENU GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {menus.map((item, index) => (
            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg p-3">
              <div className="flex gap-3">
                <div className="relative h-24 w-24 shrink-0 rounded-lg overflow-hidden bg-gray-100">
                  <Image src={item.gambar} alt={item.nama} fill className="object-cover" />
                </div>
                <div className="flex flex-col justify-between py-1">
                  <div>
                    <h4 className="font-bold text-lg leading-tight text-gray-800">{item.nama}</h4>
                    <p className="text-[10px] font-bold text-gray-600">{item.kategori}</p>
                    <p className="text-[8px] text-gray-500 leading-tight mt-1">{item.deskripsi}</p>
                  </div>
                  <p className="font-bold text-sm mt-1 text-gray-900">{item.harga}</p>
                </div>
              </div>
              
              <div className="mt-3">
                <div className={`text-center py-1 rounded-full text-[10px] font-bold text-white ${index === 1 ? 'bg-red-600' : 'bg-green-500'}`}>
                  {index === 1 ? 'Kosong (0)' : `Tersedia (${item.stok})`}
                </div>
                
                <div className="flex gap-1 mt-2">
                  <button className="flex-1 bg-orange-100 text-[#F37021] text-[10px] font-bold py-1.5 rounded flex items-center justify-center gap-1 hover:bg-orange-200">
                    Detail <ClipboardList size={12} />
                  </button>
                  <button className="flex-1 bg-orange-100 text-[#F37021] text-[10px] font-bold py-1.5 rounded flex items-center justify-center gap-1 hover:bg-orange-200">
                    Edit <Edit size={12} />
                  </button>
                  <button 
                    onClick={() => setShowDeleteModal(true)} // Memicu modal muncul saat diklik
                    className="flex-1 bg-red-600 text-white text-[10px] font-bold py-1.5 rounded flex items-center justify-center gap-1 hover:bg-red-700"
                  >
                    Hapus <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PAGINATION */}
        <div className="mt-12 flex items-center justify-center gap-4 text-white font-medium text-sm">
          <span>Halaman 1 dari 10</span>
          <div className="flex gap-2">
            <button className="p-1 hover:bg-orange-600 rounded"><ChevronLeft size={20} /></button>
            <button className="p-1 hover:bg-orange-600 rounded"><ChevronRight size={20} /></button>
          </div>
        </div>
      </section>

      {/* Komponen Modal yang dipanggil secara kondisional */}
      <DeleteModal 
        isOpen={showDeleteModal} 
        onClose={() => setShowDeleteModal(false)} 
        onConfirm={() => {
          console.log("Proses hapus dilakukan");
          setShowDeleteModal(false);
        }} 
      />
    </main>
  );
}