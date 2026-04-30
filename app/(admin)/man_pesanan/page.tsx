import Sidebar from "@/component/sidebar";
import { BellIcon, SearchIcon } from "@/component/icon";
import Image from "next/image";
import { ClipboardList, Trash2, ChevronLeft, ChevronRight, Plus, Printer } from "lucide-react";

export default function ManajemenPesananPage() {
  const orders = [
    { id: "A-T001", tanggal: "4 Jan 2024", nama: "Aulia Rachmah", kamar: "A-12", pesanan: "Paket 2", jumlah: 10, total: "Rp.150,000", status: "Diterima" },
    { id: "A-T001", tanggal: "4 Jan 2024", nama: "Amelia Putri", kamar: "A-12", pesanan: "Paket 5", jumlah: 10, total: "Rp.150,000", status: "Diproses" },
    { id: "A-T001", tanggal: "4 Jan 2024", nama: "Aulia Rachmah", kamar: "A-12", pesanan: "Paket 1", jumlah: 10, total: "Rp.150,000", status: "Dikirim" },
    { id: "A-T001", tanggal: "1 Jan 2024", nama: "Aulia Rachmah", kamar: "A-12", pesanan: "Paket 5", jumlah: 30, total: "Rp.450,000", status: "Selesai" },
    { id: "A-T001", tanggal: "1 Jan 2024", nama: "Aulia Rachmah", kamar: "A-12", pesanan: "Paket 2", jumlah: 4, total: "Rp.40,000", status: "Dibatalkan" },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* HEADER */}
      <div className="flex w-full items-center justify-between px-4 py-4 bg-white">
        <div className="flex items-center gap-4">
          <Sidebar />
          <h1 className="text-xl font-semibold text-gray-800">Manajemen Pemesanan</h1>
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

      {/* CONTENT AREA */}
      <section 
        className="min-h-[calc(100vh-80px)] bg-[#F37021] px-8 pt-20 pb-20 relative"
        style={{ 
          backgroundImage: "url(/bg-top-dashboard.svg)", 
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100% auto' ,
          backgroundPosition: 'center -100px'
        }}
      >
        {/* FILTER & ACTION BUTTONS */}
        <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
          <div className="flex items-center gap-2">
            <span className="text-white font-medium">Status</span>
            <select className="bg-white rounded-lg px-4 py-2 text-sm outline-none">
              <option>Semua</option>
              <option>Diterima</option>
              <option>Selesai</option>
            </select>
          </div>
          
          <div className="flex gap-3">
            <button className="bg-white text-gray-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm">
              <Plus size={16} /> Tambah Pesanan Baru
            </button>
            <button className="bg-white text-gray-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm">
              <Printer size={16} /> Cetak Daftar Pesanan
            </button>
          </div>
        </div>

        {/* DATA TABLE */}
        <div className="overflow-x-auto rounded-2xl shadow-xl">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F24822] text-white uppercase text-xs font-bold">
              <tr>
                <th className="px-6 py-4">Id Tagihan</th>
                <th className="px-6 py-4">Tanggal</th>
                <th className="px-6 py-4">Nama</th>
                <th className="px-6 py-4">Kamar</th>
                <th className="px-6 py-4">Pesanan</th>
                <th className="px-6 py-4">Jumlah</th>
                <th className="px-6 py-4">Total Harga</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order, index) => (
                <tr key={index} className="bg-white hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-700">{order.id}</td>
                  <td className="px-6 py-4 text-gray-600">{order.tanggal}</td>
                  <td className="px-6 py-4 text-gray-600">{order.nama}</td>
                  <td className="px-6 py-4 text-gray-600">{order.kamar}</td>
                  <td className="px-6 py-4 text-gray-600">{order.pesanan}</td>
                  <td className="px-6 py-4 text-gray-600">{order.jumlah}</td>
                  <td className="px-6 py-4 text-gray-900 font-bold">{order.total}</td>
                  <td className="px-6 py-4 text-center">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex justify-center gap-2">
                      <button className="p-2 bg-orange-100 text-orange-600 rounded-lg hover:bg-orange-200">
                        <ClipboardList size={18} />
                      </button>
                      <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">
                        <Trash2 size={18} />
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
            <button className="p-1 hover:bg-white/20 rounded"><ChevronLeft size={20} /></button>
            <button className="p-1 hover:bg-white/20 rounded"><ChevronRight size={20} /></button>
          </div>
        </div>
      </section>
    </main>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: any = {
    Diterima: "bg-gray-500 text-white",
    Diproses: "bg-yellow-400 text-gray-800",
    Dikirim: "bg-orange-500 text-white",
    Selesai: "bg-green-500 text-white",
    Dibatalkan: "bg-red-500 text-white",
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${styles[status] || "bg-gray-100"}`}>
      {status}
    </span>
  );
}