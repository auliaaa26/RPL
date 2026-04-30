import Sidebar from "@/component/sidebar";
import { BellIcon, SearchIcon } from "@/component/icon";
import Image from "next/image";
// 1. IMPORT IKON DARI LUCIDE DISINI
import { FileText, Wallet, Landmark, RefreshCw, TrendingUp, TrendingDown } from "lucide-react";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* HEADER */}
      <div className="flex w-full items-center justify-between px-6 py-4 bg-white">
        <Sidebar />

        <div className="relative w-1/3">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
            <SearchIcon />
          </div>
          <input
            type="text"
            className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-4 outline-none focus:ring-1 focus:ring-orange-500"
            placeholder="Search"
          />
        </div>

        <div className="flex items-center gap-8">
          <div className="cursor-pointer text-gray-600">
            <BellIcon />
          </div>
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-gray-200">
              <Image src="/bg-login.png" alt="profile" fill className="object-cover" />
            </div>
            <span className="text-sm font-medium text-gray-700">Adelia maulidiya sari</span>
          </div>
        </div>
      </div>

      {/* AREA ORANGE */}
      <section 
        className="min-h-[calc(100vh-80px)] bg-[#F37021] px-8 pt-1 pb-10"
        style={{ 
          backgroundImage: "url(/bg-top-dashboard.svg)", 
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'top center',
          backgroundSize: '100% auto' 
        }}
      >
        <h1 className="mb-8 text-2xl font-bold text-gray-800">Dashboard</h1>

        {/* STATS CARDS - Pakai Ikon Lucide */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard 
            title="Total Pesanan hari ini" 
            value="45" 
            trend="8% Lebih besar dari kemarin" 
            trendUp={true} 
            iconBg="bg-indigo-100"
            iconColor="text-indigo-600"
            Icon={FileText} 
          />
          <StatCard 
            title="Total Pendapatan hari ini" 
            value="Rp.1.125.000" 
            trend="1.3% Lebih besar dari kemarin" 
            trendUp={true} 
            iconBg="bg-orange-100"
            iconColor="text-orange-600"
            Icon={Wallet}
          />
          <StatCard 
            title="Pesanan Jatuh Tempo" 
            value="Rp.289,000" 
            trend="Nominal yang belum dibayar" 
            trendUp={false}
            iconBg="bg-teal-100"
            iconColor="text-teal-600"
            Icon={Landmark}
          />
          <StatCard 
            title="Total Pending" 
            value="20" 
            trend="" 
            iconBg="bg-rose-100"
            iconColor="text-rose-600"
            Icon={RefreshCw}
          />
        </div>

        {/* WHITE BOX CHART */}
        <div className="mt-8 rounded-2xl bg-white p-8 shadow-lg">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-lg font-bold text-gray-800">Detail Penjualan</h2>
            <div className="text-xs border rounded-md px-3 py-1 text-gray-400 flex items-center gap-2 cursor-pointer">
                October <span>▼</span>
            </div>
          </div>
          <div className="h-64 w-full bg-[#fcfcfc] rounded-xl flex items-center justify-center border border-gray-100">
             <p className="text-gray-300">Grafik Detail Penjualan</p>
          </div>
        </div>
      </section>
    </main>
  );
}

// Komponen Card dengan Ikon Lucide
function StatCard({ title, value, trend, trendUp, iconBg, iconColor, Icon }: any) {
  return (
    <div className="flex flex-col justify-between rounded-2xl bg-white p-5 shadow-sm min-h-[150px]">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-[11px] font-medium text-gray-400 uppercase">{title}</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
        </div>
        {/* LINGKARAN IKON */}
        <div className={`p-3 rounded-2xl ${iconBg} ${iconColor}`}>
            <Icon size={24} strokeWidth={2.5} />
        </div>
      </div>
      {trend && (
        <p className={`mt-4 text-[10px] flex items-center gap-1 font-medium ${trendUp ? 'text-teal-600' : 'text-rose-600'}`}>
          {trendUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />} 
          {trend}
        </p>
      )}
    </div>
  );
}