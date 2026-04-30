"use client";

import { useState } from "react";
import {
  BookIcon,
  FileBookmarkIcon,
  fileLockIcon,
  FileMedicalIcon,
  HomeIcon,
  MenuIcon,
} from "./icon";
import { NavItems } from "./reusable";
import Image from "next/image";
import Link from "next/link"; // [1] Tambahkan import Link

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <button onClick={handleToggle} className="cursor-pointer">
        <MenuIcon />
      </button>

      {isOpen && (
        <aside className="z-[99] fixed inset-0 flex h-screen w-screen">
          {/* SISI KIRI: Sidebar Content */}
          <div className="w-[300px] bg-white shadow-2xl flex flex-col h-full overflow-y-auto">
            
            {/* TOP AREA (Orange) */}
            <div className="bg-[#F37021] flex flex-col items-center gap-4 rounded-br-[100px] pt-14 pb-10 px-6">
              <div className="relative h-16 w-16 bg-white rounded-full p-1 flex items-center justify-center">
                <Image src={"/logo.svg"} alt="logo" width={70} height={70} />
              </div>
              <h3 className="text-sm font-bold text-black text-center leading-tight">
                Warung Kuliner 3 Putri
              </h3>
            </div>

            {/* MENU AREA */}
            <nav className="flex-1 py-8">
              <ul className="flex w-full flex-col gap-1 pl-4">
                <li><NavItems label="Dashboard" icon={HomeIcon} active href="/dashboard" /></li>
                <li><NavItems label="Manajemen Pesanan" icon={FileBookmarkIcon} href="/man_pesanan"/></li>
                <li><NavItems label="Manajemen Pembayaran Tempo" icon={FileMedicalIcon} href="/man_pembayaran_tempo" /></li>
                <li><NavItems label="Manajemen Menu" icon={BookIcon} href="/man_menu" /></li>
                <li><NavItems label="Data Pelanggan" icon={fileLockIcon} href="/man_data_pelanggan" /></li>
              </ul>
            </nav>

            {/* PROFILE AREA (Bottom) - Sekarang bisa diklik ke halaman profil */}
            <Link 
              href="/user" 
              onClick={() => setIsOpen(false)} // Menutup sidebar saat diklik
              className="p-6 border-t border-gray-100 flex items-center gap-3 hover:bg-orange-50 transition-colors group"
            >
              <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-orange-100 group-hover:border-[#F37021]">
                <Image src={"/bg-login.png"} alt="profil" fill className="object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-700 uppercase tracking-wide group-hover:text-[#F37021]">
                  Adelia maulidiya sari
                </span>
                <span className="text-[10px] text-gray-500">Admin 1</span>
              </div>
            </Link>
          </div>

          {/* SISI KANAN: Overlay untuk tutup sidebar */}
          <div 
            className="flex-1 bg-black/40 backdrop-blur-sm" 
            onClick={() => setIsOpen(false)}
          ></div>
        </aside>
      )}
    </>
  );
}