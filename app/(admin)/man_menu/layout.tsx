export const metadata = {
  title: "Manajemen Menu | Warung Kuliner 3 Putri",
};

export default function ManajemenMenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <section className="w-full">{children}</section>;
}