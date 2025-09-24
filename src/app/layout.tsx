import "./globals.css";
import Navbar from "@/components/Navbar";
export const metadata = {
  title: "AQSA MALIK Portfolio",
  description: "Professional shining portfolio of AQSA MALIK with contact info and modern design.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        <Navbar />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
