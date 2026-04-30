// app/(admin)/profil/layout.tsx

export const metadata = {
  title: "Profil Saya | Warung Kuliner 3 Putri",
};

export default function ProfilLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <section className="w-full">{children}</section>;
}