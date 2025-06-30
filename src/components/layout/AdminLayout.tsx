"use client";

import { useEffect } from "react";
import { getUserRoleFromToken } from "../../utils/auth";
import { useRouter } from "next/navigation";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    const role = getUserRoleFromToken();
    if (role !== "ADMIN") {
      router.push("/not-authorized");
    }
  }, [router]);

  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
