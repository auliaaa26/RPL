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
        <>
          <aside className="Z-50 absolute top-0 left-0 flex h-full w-full">
            <div className="w-md bg-white shadow-lg shadow-white">
              {/* top */}
              <div className="bg-primary ring-primary/15 flex h-1/4 flex-col items-center gap-5 rounded-br-full py-10 ring-10">
                <div className="relative h-20 w-20">
                  <Image src={"/logo.svg"} alt="logo" fill />
                </div>
                <h3 className="text-lg font-semibold">
                  Warung Kuliner 3 Putri
                </h3>
              </div>

              {/* menu */}
              <nav className="flex h-2/4 flex-col items-center items-end justify-center">
                <ul className="flex w-8/9 flex-col">
                  <li>
                    <NavItems label="Dashboard" icon={HomeIcon} active />
                  </li>

                  <li>
                    <NavItems
                      label="Manajemen Pesanan"
                      icon={FileBookmarkIcon}
                    />
                  </li>
                  <li>
                    <NavItems
                      label="Manajemen Pembeyaran Tempo"
                      icon={FileMedicalIcon}
                    />
                  </li>
                  <li>
                    <NavItems label="Manajeme Menu" icon={BookIcon} />
                  </li>
                  <li>
                    <NavItems label="Data Pelanggan" icon={fileLockIcon} />
                  </li>
                </ul>
              </nav>
              {/* profile */}
              <div className="flex h-1/4 items-end justify-start px-5 py-3">
                <div className="flex items-center justify-center gap-3">
                  <div className="relative h-16 w-16 overflow-hidden rounded-full">
                    <Image src={"/bg-login.png"} alt="profil" fill />
                  </div>
                  <span className="text-lg">nama admin</span>
                </div>
              </div>
            </div>

            {/* close area */}
            <div
              className="h-full w-full bg-black/50"
              onClick={() => setIsOpen(false)}
            ></div>
          </aside>
        </>
      )}
    </>
  );
}
