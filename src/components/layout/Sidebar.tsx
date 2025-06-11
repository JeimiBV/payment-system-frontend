"use client";

import { BanknoteArrowUp, File, FileDigit, Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "Dashboard", icon: Home, href: "/dashboard" },
  { label: "Cartas de invitación", icon: File, href: "/admin/invitation-letters" },
  { label: "Acta de notas", icon: FileDigit, href: "/admin/grade-reports" },
  { label: "Carta de pago", icon: BanknoteArrowUp, href: "/payment-letters" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-gray-900 text-white flex flex-col justify-between px-4 py-6">
      <div>
        <h1 className="text-2xl font-bold mb-6">Admin</h1>

        <nav className="space-y-1">
          {navItems.map(({ label, icon: Icon, href }) => (
            <Link
              key={label}
              href={href}
              className="flex items-center gap-3 text-sm px-3 py-2 rounded-md hover:bg-gray-800 transition-colors"
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-3 mt-6">
        <Image
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="User Avatar"
          className="w-9 h-9 rounded-full"
          width={36}
          height={36}
          unoptimized
        />
        <div>
          <p className="text-sm font-medium">Tom Cook</p>
          <p className="text-xs text-gray-400">Admin</p>
        </div>
      </div>
    </aside>
  );
}
