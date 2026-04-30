"use client";

import { useState } from "react";
import Sidebar from "@/component/sidebar";
import { BellIcon, SearchIcon } from "@/component/icon";
import Image from "next/image";
import { 
  ClipboardList, 
  Edit, 
  Trash2, 
  ChevronLeft, 
  ChevronRight, 
  UserPlus,
  FileText
} from "lucide-react";
import DeleteModal from "@/component/DeleteModal";

export default function DataPelangganPage() {
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const dataPelanggan = [
    { id: "T001", nama: "Aulia Rachmah", kamar: "A-12", telp: "08973858948", tipe: "Reguler", tagihan: "Rp.150,000", status: "Aktif" },
    { id: "T002", nama: "Aulia Rachmah", kamar: "A-12", telp: "08551367887", tipe: "Tempo", tagihan: "1 Feb 2024", status: "Aktif" },
    { id: "T001", nama: "Aulia Rachmah", kamar: "A-12", telp: "08973858948", tipe: "Paket 1", tagihan: "Rp.4500.00", status: "Aktif" },
    { id: "T001", nama: "Aulia Rachmah", kamar: "A-12", telp: "08973858948", tipe: "Paket 1", tagihan: "Rp.4500.00", status: "Non-Aktif" },
    { id: "T001", nama: "Aulia Rachmah", kamar: "A-12", telp: "08973858948", tipe: "Paket 1", tagihan: "Rp.4500.00", status: "Aktif" },
    { id: "T001", nama: "Aulia Rachmah", kamar: "A-12", telp: "08973858948", tipe: "Paket 1", tagihan: "Rp.4500.00", status: "Non-Aktif" },
    { id: "T001", nama: "Aulia Rachmah", kamar: "A-12", telp: "08973858948", tipe: "Paket 1", tagihan: "Rp.4500.00", status: "Non-Aktif" },
    { id: "T001", nama: "Aulia Rachmah", kamar: "A-12", telp: "08973858948", tipe: "Paket 1", tagihan: "Rp.4500.00", status: "Non-Aktif" },
  ];

  return (
    <main className="min-h-screen bg-white relative">
      {/* HEADER */}
      <div className="flex w-full items-center justify-between px-4 py-4 bg-white">
        <div className="flex items-center gap-4">
          <Sidebar />
          <h1 className="text-xl font-semibold text-gray-800">Data Pelanggan</h1>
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
        className="min-h-[calc(100vh-80px)] bg-[#F37021] px-8 pt-20 pb-20 relative"
        style={{ 
          backgroundImage: "url(/bg-top-dashboard.svg)", 
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100% auto',
          backgroundPosition: 'center -100px' 
        }}
      >
        {/* FILTER AREA */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 mt-4">
          <div className="flex items-center gap-4 text-white">
            <div className="flex items-center gap-2">
              <span className="font-medium text-sm">Status</span>
              <select className="bg-white text-gray-800 rounded-lg px-3 py-1 text-sm outline-none">
                <option>Semua</option>
                <option>Aktif</option>
                <option>Non-Aktif</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-sm">Kamar :</span>
              <input type="text" placeholder="Kamar" className="bg-white text-gray-800 rounded-lg px-3 py-1 text-sm outline-none w-28" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-sm">Nama :</span>
              <input type="text" placeholder="Nama" className="bg-white text-gray-800 rounded-lg px-3 py-1 text-sm outline-none w-32" />
            </div>
          </div>
          
          <button className="bg-white text-gray-700 px-4 py-1.5 rounded-lg text-xs font-bold shadow-sm flex items-center gap-2">
            Tambah Pelanggan Baru
          </button>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto rounded-2xl shadow-xl">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F24822] border-b border-orange-400 text-white uppercase text-[11px] font-bold">
              <tr>
                <th className="px-6 py-4">Id Tagihan</th>
                <th className="px-6 py-4">Nama</th>
                <th className="px-6 py-4">Kamar/Kelas</th>
                <th className="px-6 py-4">No. Tlpn</th>
                <th className="px-6 py-4">Tipe Pemesanan</th>
                <th className="px-6 py-4">Tagihan</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white text-gray-700">
              {dataPelanggan.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium">{item.id}</td>
                  <td className="px-6 py-4">{item.nama}</td>
                  <td className="px-6 py-4">{item.kamar}</td>
                  <td className="px-6 py-4">{item.telp}</td>
                  <td className="px-6 py-4">{item.tipe}</td>
                  <td className="px-6 py-4 font-bold">{item.tagihan}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-4 py-1 rounded-full text-[10px] font-bold text-white ${item.status === 'Aktif' ? 'bg-[#4ADE80]' : 'bg-[#EF4444]'}`}>
                      {item.status} {item.status === 'Non-Aktif' && '▲'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-1.5">
                      <ActionIcon icon={<ClipboardList size={16} />} color="bg-orange-100 text-[#F37021]" />
                      <ActionIcon icon={<Edit size={16} />} color="bg-orange-100 text-[#F37021]" />
                      <ActionIcon icon={<FileText size={16} />} color="bg-orange-100 text-[#F37021]" />
                      <button 
                        onClick={() => setShowDeleteModal(true)}
                        className="p-2 rounded-lg bg-red-600 text-white hover:opacity-80"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="mt-8 flex items-center justify-center gap-4 text-white font-medium text-sm">
          <span>Halaman 1 dari 10</span>
          <div className="flex gap-2">
            <button className="p-1 hover:bg-orange-600 rounded"><ChevronLeft size={20} /></button>
            <button className="p-1 hover:bg-orange-600 rounded"><ChevronRight size={20} /></button>
          </div>
        </div>
      </section>

      <DeleteModal 
        isOpen={showDeleteModal} 
        onClose={() => setShowDeleteModal(false)} 
        onConfirm={() => setShowDeleteModal(false)} 
      />
    </main>
  );
}

function ActionIcon({ icon, color }: { icon: React.ReactNode, color: string }) {
  return (
    <button className={`p-2 rounded-lg hover:opacity-80 transition-all ${color}`}>
      {icon}
    </button>
  );
}