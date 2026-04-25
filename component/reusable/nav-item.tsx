import Link from "next/link";
import { ElementType } from "react";
interface NavItemsProps {
  active?: boolean;
  label: string;
  icon: ElementType;
}

export function NavItems({ active, label, icon: Icon }: NavItemsProps) {
  return (
    <>
      <Link
        href={"#"}
        className={`${active ? "bg-primary scale-y-105 px-5 py-3 text-white" : "hover:bg-primary/50"} flex items-center gap-3 rounded-l-full px-5 py-5 font-semibold tracking-widest transition-all duration-100 ease-in-out`}
      >
        <Icon focus={active} />
        <span className={`${active}`}>{label}</span>
      </Link>
    </>
  );
}
