"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/src/components/navbar";

type Role = "owner" | "staff" | "customer";

type DataUser = {
  isLogin: boolean;
  role: Role;
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [user, setUser] = useState<DataUser | null>(null);
  const router = useRouter()
  useEffect(() => {
    const storedUser = localStorage.getItem("dataUser");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("dataUser");
        router.push('/customer')
      }
    }
    // else router.push('/customer')
  }, []);

  return (
    // min-h-dvh makes the element cover 100% of dynamic view port while flex-col makes it stack vertical
    <div className="flex min-h-dvh flex-col bg-main text-secondary">
      {/* Nanti Disini Kasih Validasi Visibility Navbar pake Decrypted Data dari Hasil Login */}
      <Navbar
        isLogin={user?.isLogin ?? false}
        role={user?.role ?? "customer"}
      />
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}