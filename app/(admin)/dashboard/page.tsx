import Sidebar from "@/component/sidebar";
import { BellIcon, SearchIcon } from "@/component/icon";
import Image from "next/image";

export default function DashboardPage() {
  return (
    <>
      <main
        className="bg-primary min-h-screen bg-contain bg-no-repeat"
        style={{ backgroundImage: "url(/bg-top-dashboard.svg)" }}
      >
        {/* top */}
        <div className="flex w-full justify-between px-5 py-3">
          <Sidebar />

          <div className="flex items-center gap-10 pr-20">
            {/* search bar */}
            <label className="flex w-100 cursor-pointer gap-3 rounded-md border-2 p-3">
              <SearchIcon />
              <input type="text" className="outline-none" />
            </label>
            {/* notification */}
            <div className="cursor-pointer">
              <BellIcon />
            </div>
            {/* profile */}
            <div className="flex cursor-pointer items-center justify-center gap-5">
              {/* image */}
              <div className="objct-cover relative h-12 w-12 overflow-hidden rounded-full object-center">
                <Image src="/bg-login.png" alt="profile" fill />
              </div>
              <span>admin</span>
            </div>
          </div>
        </div>
        {/* content */}
        <section></section>
      </main>
    </>
  );
}
