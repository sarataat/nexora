import Sidebar from "@/src/components/layout/Sidebar";
export const metadata = {
  title: "Nexora",
  icons: {
       icon: "/favicon.ico",
  },
};
export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}