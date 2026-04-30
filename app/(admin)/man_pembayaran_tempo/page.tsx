import Sidebar from "@/component/sidebar";
import { BellIcon, SearchIcon } from "@/component/icon";
import Image from "next/image";
import { 
  ClipboardList, 
  Trash2, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  FileText, 
  Edit, 
  CreditCard 
} from "lucide-react";

export default function PembayaranTempoPage() {
  const dataTempo = [
    { id: "T001", tanggal: "1 Jan 2024", nama: "Aulia Rachmah", kamar: "A-12", pesanan: "Paket 1", tagihan: "Rp.4500.00", jatuhTempo: "1 Feb 2024", status: "Jatuh Tempo" },
    { id: "T002", tanggal: "1 Jan 2024", nama: "Aulia Rachmah", kamar: "A-12", pesanan: "Paket 1", tagihan: "Rp.4500.00", jatuhTempo: "1 Feb 2024", status: "Lunas" },
    { id: "T001", tanggal: "1 Jan 2024", nama: "Aulia Rachmah", kamar: "A-12", pesanan: "Paket 1", tagihan: "Rp.4500.00", jatuhTempo: "1 Feb 2024", status: "Jatuh Tempo" },
    { id: "T001", tanggal: "1 Jan 2024", nama: "Aulia Rachmah", kamar: "A-12", pesanan: "Paket 1", tagihan: "Rp.4500.00", jatuhTempo: "1 Feb 2024", status: "Lunas" },
    { id: "T001", tanggal: "1 Jan 2024", nama: "Aulia Rachmah", kamar: "A-12", pesanan: "Paket 1", tagihan: "Rp.4500.00", jatuhTempo: "1 Feb 2024", status: "Lunas" },
    { id: "T001", tanggal: "1 Jan 2024", nama: "Aulia Rachmah", kamar: "A-12", pesanan: "Paket 1", tagihan: "Rp.4500.00", jatuhTempo: "1 Feb 2024", status: "Jatuh Tempo" },
    { id: "T001", tanggal: "1 Jan 2024", nama: "Aulia Rachmah", kamar: "A-12", pesanan: "Paket 1", tagihan: "Rp.4500.00", jatuhTempo: "1 Feb 2024", status: "Aktif" },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* HEADER */}
      <div className="flex w-full items-center justify-between px-4 py-4 bg-white">
        <div className="flex items-center gap-4">
          <Sidebar />
          <h1 className="text-xl font-semibold text-gray-800">Manajemen Pembayaran Tempo</h1>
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
        {/* FILTER & ACTIONS */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-white font-medium">Status</span>
            <select className="bg-white rounded-lg px-4 py-1.5 text-sm outline-none border-none">
              <option>Semua</option>
              <option>Lunas</option>
              <option>Jatuh Tempo</option>
            </select>
          </div>
          
          <div className="flex gap-3">
            <button className="bg-white text-gray-700 px-4 py-2 rounded-lg text-xs font-bold shadow-sm">
              Buat Tagihan Tempo Baru
            </button>
            <button className="bg-white text-gray-700 px-4 py-2 rounded-lg text-xs font-bold shadow-sm">
              Cetak Laporan Piutang
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto rounded-2xl shadow-xl">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F24822] border-b border-orange-400 text-white uppercase text-[11px] font-bold">
              <tr>
                <th className="px-6 py-4">Id Tagihan</th>
                <th className="px-6 py-4">Tanggal</th>
                <th className="px-6 py-4">Nama</th>
                <th className="px-6 py-4">Kamar</th>
                <th className="px-6 py-4">Pesanan</th>
                <th className="px-6 py-4">Total Tagihan</th>
                <th className="px-6 py-4">Jatuh Tempo</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {dataTempo.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-700">{item.id}</td>
                  <td className="px-6 py-4 text-gray-600">{item.tanggal}</td>
                  <td className="px-6 py-4 text-gray-600">{item.nama}</td>
                  <td className="px-6 py-4 text-gray-600">{item.kamar}</td>
                  <td className="px-6 py-4 text-gray-600">{item.pesanan}</td>
                  <td className="px-6 py-4 text-gray-900 font-bold">{item.tagihan}</td>
                  <td className="px-6 py-4 text-gray-600">{item.jatuhTempo}</td>
                  <td className="px-6 py-4 text-center">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-1.5">
                      <ActionBtn icon={<ClipboardList size={16} />} color="bg-orange-100 text-orange-600" />
                      <ActionBtn icon={<Edit size={16} />} color="bg-orange-100 text-orange-600" />
                      <ActionBtn icon={<CreditCard size={16} />} color="bg-orange-100 text-orange-600" />
                      <ActionBtn icon={<Trash2 size={16} />} color="bg-gray-200 text-gray-700" />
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
            <button className="p-1"><ChevronLeft size={20} /></button>
            <button className="p-1"><ChevronRight size={20} /></button>
          </div>
        </div>
      </section>
    </main>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: any = {
    "Jatuh Tempo": "bg-orange-500 text-white",
    "Lunas": "bg-green-500 text-white",
    "Aktif": "bg-yellow-400 text-gray-800",
  };
  return (
    <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase ${colors[status]}`}>
      {status}
    </span>
  );
}

function ActionBtn({ icon, color }: any) {
  return (
    <button className={`p-2 rounded-lg hover:opacity-80 transition-all ${color}`}>
      {icon}
    </button>
  );
}