// app/(admin)/pembayaran-tempo/layout.tsx

export const metadata = {
  title: "Manajemen Pembayaran Tempo | Warung Kuliner 3 Putri",
  description: "Halaman pengelola piutang dan jatuh tempo pelanggan",
};

export default function PembayaranTempoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="w-full">
      {/* Layout ini hanya bertugas merender halaman page.tsx */}
      {children}
    </section>
  );
}