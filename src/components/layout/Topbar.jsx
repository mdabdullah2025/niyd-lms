import { useLayout } from "../../app/LayoutContext";

export default function Topbar() {
  const { toggleSidebar } = useLayout();

  return (
    <header className="sticky top-0 z-20 h-16 bg-white border-b flex items-center justify-between px-4 lg:px-6">

      {/* Mobile menu button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden p-2 rounded-md hover:bg-slate-200"
      >
        ☰
      </button>

      <h1 className="text-lg font-semibold">
        NIYD Library Management
      </h1>

      <div className="flex items-center gap-4">
        <span className="hidden sm:block text-sm text-slate-600">Admin</span>

        <div className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center font-semibold">
          A
        </div>
      </div>

    </header>
  );
}
