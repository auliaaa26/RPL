import Link from "next/link"; // 1. Import Link

export function NavItems({ label, icon: Icon, active, href = "#" }: any) {
  return (
    // 2. Bungkus dengan Link
    <Link href={href} className="w-full">
      <div className={`
        flex items-center gap-4 px-4 py-3 rounded-l-full cursor-pointer transition-all
        ${active ? 'bg-[#F37021] text-white' : 'text-gray-600 hover:bg-orange-50'}
      `}>
        <div className={active ? "text-white" : "text-gray-400"}>
          <Icon size={20} />
        </div>
        <span className="font-bold text-sm whitespace-nowrap">{label}</span>
      </div>
    </Link>
  );
}