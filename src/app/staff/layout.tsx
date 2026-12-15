"use client";

import { useEffect, useState } from "react";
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

  useEffect(() => {
    const storedUser = localStorage.getItem("dataUser");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("dataUser");
      }
    }
  }, []);

  return (
    <>
      <Navbar
        isLogin={user?.isLogin ?? false}
        role={user?.role ?? "customer"}
          />
      {children}
    </>
  );
}