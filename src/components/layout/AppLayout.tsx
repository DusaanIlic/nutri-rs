
import { useEffect } from "react";
import type { ReactNode } from "react";

import { NavLink, useLocation } from "react-router";

import {
  Leaf,
  LayoutDashboard,
  Search,
  BookOpen,
  Target,
} from "lucide-react";

type AppLayoutProps = {
  children: ReactNode;
};

const navigation = [
  { label: "Pregled", path: "/", icon: LayoutDashboard },
  { label: "Namirnice", path: "/namirnice", icon: Search },
  { label: "Dnevnik", path: "/dnevnik", icon: BookOpen },
  { label: "Moji ciljevi", path: "/ciljevi", icon: Target },
];

function AppLayout({ children }: AppLayoutProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#f7faf8] text-[#19312d]">

      {/* Desktop navigacija */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-gray-200 bg-white p-6 lg:block">

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#124638] p-2 text-white">
            <Leaf size={22} />
          </div>

          <h1 className="text-2xl font-bold">
            nutri<span className="text-[#169b74]">rs.</span>
          </h1>
        </div>

        <nav
          aria-label="Glavna navigacija"
          className="mt-12 space-y-2"
        >
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#e8f5ee] text-[#124638]"
                      : "text-gray-600 hover:bg-[#e8f5ee] hover:text-[#124638]"
                  }`
                }
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {/* Glavni sadrzaj */}
      <div className="min-h-screen lg:ml-64">

        <header className="flex items-center gap-2 border-b border-gray-200 bg-white px-5 py-4 lg:hidden">
          <Leaf size={24} className="text-[#169b74]" />

          <span className="text-xl font-bold">
            nutrirs.
          </span>
        </header>

        <main className="mx-auto w-full max-w-[1440px] px-4 pb-28 pt-8 sm:px-6 lg:px-8 lg:pb-10 lg:pt-10">
          {children}
        </main>
      </div>

      {/* Mobilna navigacija */}
      <nav
        aria-label="Mobilna navigacija"
        className="fixed inset-x-0 bottom-0 z-50 flex justify-around border-t border-gray-200 bg-white px-2 py-3 lg:hidden"
      >
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex min-w-0 flex-1 flex-col items-center gap-1 rounded-lg px-1 py-2 text-[11px] transition-colors ${
                  isActive
                    ? "bg-[#e8f5ee] text-[#124638]"
                    : "text-gray-600 hover:bg-[#e8f5ee] hover:text-[#169b74]"
                }`
              }
            >
              <Icon size={21} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

export default AppLayout;
