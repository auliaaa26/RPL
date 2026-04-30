// layout.tsx
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Cukup kembalikan children saja agar tidak ada sidebar dobel
  return <>{children}</>;
}