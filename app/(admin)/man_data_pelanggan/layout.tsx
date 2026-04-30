// app/(admin)/man_pelanggan/layout.tsx

export const metadata = {
  title: "Data Pelanggan | Warung Kuliner 3 Putri",
};

export default function DataPelangganLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <section className="w-full">{children}</section>;
}