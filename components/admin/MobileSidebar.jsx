"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Wrench,
  Settings,
  ClipboardList,
  X,
  LogOut
  ,CalendarX2,
  FileText,
 Newspaper,
 PhoneCall
} from "lucide-react";

export default function MobileSidebar({
  setSidebarOpen,
}) {
  const pathname = usePathname();

  const links = [
  {
    name: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Add Service",
    href: "/admin/services/add",
    icon: Wrench,
  },
  {
    name: "Manage Services",
    href: "/admin/services/manage",
    icon: Settings,
  },
  {
    name: "Availability",
    href: "/admin/availability",
    icon: CalendarX2,
  },
  {
    name: "Bookings",
    href: "/admin/bookings",
    icon: ClipboardList,
  },
  {
    name: "Call-back Leads",
    href: "/admin/leads",
    icon: PhoneCall,
  },
  {
  name: "Add Blog",
  href: "/admin/blogs/add",
  icon: FileText,
},
{
  name: "Manage Blogs",
  href: "/admin/blogs/manage",
  icon: Newspaper,
},
];

const router = useRouter();

const handleLogout =
  async () => {

    try {

      await fetch(
        "/api/admin/logout",
        {
          method: "POST",
        }
      );

      setSidebarOpen(false);

      router.push("/login");

      router.refresh();

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div
  className="
    fixed
    right-0
    top-0
    h-screen
    w-[280px]
    bg-[#050505]
    border-l
    border-white/10
    shadow-2xl
  "
>

      <div className="flex items-center justify-between p-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10">
            <Image
              src="/logo.png"
              alt="logo"
              fill
              className="object-contain"
            />
          </div>

          <span className="font-semibold text-white">
            Mechanic Near You
          </span>
        </div>

        <button
          onClick={() =>
            setSidebarOpen(false)
          }
          className="text-white"
        >
          <X size={22} />
        </button>
      </div>

      <div className="p-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() =>
                setSidebarOpen(false)
              }
              className={`flex items-center gap-3 rounded-xl px-4 py-3 ${
                pathname === link.href
                  ? "bg-blue-600 text-white"
                  : "text-zinc-400"
              }`}
            >
              <Icon size={18} />
              {link.name}
            </Link>
          );
        })}
      </div>
      <div className="border-t border-white/10 p-4">

 <button
  onClick={handleLogout}
  className="
    flex w-full items-center gap-3
    rounded-2xl px-4 py-3
    text-red-400 transition-all
    hover:bg-red-500/10
    hover:text-red-300
  "
>
  <LogOut size={18} />
  Logout
</button>

        <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3 text-center">
          <p className="text-xs text-zinc-500">
            Version
          </p>

          <p className="text-sm font-semibold text-white">
            v1.0.0
          </p>
        </div>
      </div>
    </div>
  );
}