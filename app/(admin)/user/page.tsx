"use client";

import Sidebar from "@/component/sidebar";
import { BellIcon } from "@/component/icon";
import Image from "next/image";
import { Mail, Phone, MapPin, Edit3, LogOut, Pencil } from "lucide-react";

export default function ProfilPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* HEADER */}
      <div className="flex w-full items-center justify-between px-6 py-4 bg-white">
        <Sidebar />
        <BellIcon />
      </div>

      {/* CONTENT AREA (ORANGE) */}
      <section className="min-h-[calc(100vh-80px)] flex items-center justify-center px-10 pb-10">
        <div className="bg-[#F37021] w-full max-w-5xl rounded-[40px] p-12 flex flex-col md:flex-row items-center gap-16 shadow-2xl relative overflow-hidden">
          
          {/* LEFT SIDE: PHOTO & IDENTITY */}
          <div className="flex flex-col items-center gap-4 shrink-0">
            <div className="relative">
              <div className="h-56 w-56 rounded-full border-4 border-white overflow-hidden relative shadow-lg">
                <Image 
                  src="/bg-login.png" // Ganti dengan foto user aslimu
                  alt="Profil" 
                  fill 
                  className="object-cover"
                />
              </div>
              {/* Tombol Pensil Kecil */}
              <button className="absolute bottom-4 right-4 bg-[#F37021] border-2 border-white p-1.5 rounded-full text-white shadow-md hover:scale-110 transition-transform">
                <Pencil size={16} />
              </button>
            </div>
            
            <div className="text-center mt-2">
              <h2 className="text-2xl font-black text-[#1A202C]">Siti Alyana</h2>
              <p className="text-lg font-medium text-[#1A202C]">Admin 1</p>
            </div>
          </div>

          {/* RIGHT SIDE: DETAILS */}
          <div className="flex-1 w-full space-y-6">
            {/* Email */}
            <div className="space-y-2">
              <label className="text-[#1A202C] font-bold text-sm ml-1">Email</label>
              <div className="flex items-center gap-4 bg-[#D9D9D9] p-4 rounded-xl shadow-inner">
                <div className="text-[#F37021]"><Mail size={20} /></div>
                <span className="text-gray-700 font-medium">ummaa5182@ummoh.com</span>
              </div>
            </div>

            {/* No Telp */}
            <div className="space-y-2">
              <label className="text-[#1A202C] font-bold text-sm ml-1">No. Telp</label>
              <div className="flex items-center gap-4 bg-[#D9D9D9] p-4 rounded-xl shadow-inner">
                <div className="text-[#F37021]"><Phone size={20} /></div>
                <span className="text-gray-700 font-medium">33757005467</span>
              </div>
            </div>

            {/* Alamat */}
            <div className="space-y-2">
              <label className="text-[#1A202C] font-bold text-sm ml-1">Alamat</label>
              <div className="flex items-center gap-4 bg-[#D9D9D9] p-4 rounded-xl shadow-inner">
                <div className="text-[#F37021]"><MapPin size={20} /></div>
                <span className="text-gray-700 font-medium">Jl.raya pondok petir Rt 002/007 Depok</span>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-6 pt-10">
              {/* Button Edit */}
              <div className="flex-1 flex flex-col items-center gap-5">
                <button className="w-full bg-white text-[#F37021] py-3 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-md hover:bg-gray-50 transition-all">
                  <Edit3 size={20} /> Edit
                </button>
              </div>

              {/* Button Logout */}
              <div className="flex-1 flex flex-col items-center gap-2">
                <button className="w-full bg-[#CC2B2B] text-white py-3 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-md hover:bg-red-800 transition-all">
                  <LogOut size={20} /> Log Out
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}