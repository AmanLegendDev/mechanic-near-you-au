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
  LogOut,
  ChevronRight,
  CalendarX2,
  FileText,
 Newspaper,
 PhoneCall
} from "lucide-react";

export default function Sidebar() {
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

      router.push(
        "/login"
      );

      router.refresh();

    } catch (error) {

      console.log(error);

    }
  };

  return (
   <aside className="fixed left-0 top-0 z-50 hidden h-screen w-72 flex-col border-r border-white/10 bg-[#050505] lg:flex">

      {/* Logo Section */}
      <div className="relative border-b border-white/10 p-6">

        <div className="absolute left-0 top-0 h-40 w-40 rounded-full bg-blue-600/10 blur-[90px]" />

        <div className="relative flex items-center gap-4">
          <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-blue-500/20 bg-white/5">
            <Image
              src="/logo.png"
              alt="Logo"
              fill
              className="object-contain p-2"
            />
          </div>

          <div>
            <h2 className="text-lg font-bold text-white">
              Mechanic Near You
            </h2>

            <p className="text-xs tracking-wider text-blue-400">
              ADMIN PANEL
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <p className="mb-4 px-3 text-xs uppercase tracking-[0.25em] text-zinc-500">
          Navigation
        </p>

        <div className="space-y-2">
          {links.map((link) => {
            const Icon = link.icon;

            const active =
              pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  group relative flex items-center justify-between
                  rounded-2xl px-4 py-3 transition-all duration-300
                  ${
                    active
                      ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-[0_0_35px_rgba(37,99,235,0.35)]"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white"
                  }
                `}
              >
                {active && (
                  <div className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-white" />
                )}

                <div className="flex items-center gap-3">
                  <Icon size={18} />
                  <span>{link.name}</span>
                </div>

                <ChevronRight
                  size={16}
                  className={`
                    transition
                    ${
                      active
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    }
                  `}
                />
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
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
    </aside>
  );
}