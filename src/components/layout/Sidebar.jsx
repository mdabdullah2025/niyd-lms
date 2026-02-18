import { NavLink } from "react-router-dom";
import { useLayout } from "../../app/LayoutContext";

export default function Sidebar() {
  const { sidebarOpen, closeSidebar } = useLayout();

  const navItem =
    "flex items-center gap-3 px-4 py-2 rounded-lg transition hover:bg-slate-200";
  const active = "bg-emerald-500 text-white hover:bg-emerald-500";

  return (
    <>
      {/* Overlay (mobile) */}
      {sidebarOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r transform transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0 lg:static lg:flex lg:flex-col`}
      >
        <div className="h-16 flex items-center justify-center border-b font-bold text-lg text-emerald-600">
          NIYD LMS
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <NavLink to="/dashboard" onClick={closeSidebar} className={({isActive}) => `${navItem} ${isActive ? active : ""}`}>ড্যাশবোর্ড</NavLink>
          <NavLink to="/books" onClick={closeSidebar} className={({isActive}) => `${navItem} ${isActive ? active : ""}`}>বই</NavLink>
          <NavLink to="/members" onClick={closeSidebar} className={({isActive}) => `${navItem} ${isActive ? active : ""}`}>সদস্য</NavLink>
          <NavLink to="/transactions" onClick={closeSidebar} className={({isActive}) => `${navItem} ${isActive ? active : ""}`}>লেনদেন</NavLink>
        </nav>
      </aside>
    </>
  );
}
