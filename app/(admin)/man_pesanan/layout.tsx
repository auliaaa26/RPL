export default function ManajemenPesananLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      {/* Kamu bisa menambahkan header khusus di sini jika perlu */}
      {children}
    </section>
  );
}