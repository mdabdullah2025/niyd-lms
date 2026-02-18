import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-100">

      <Sidebar />

      <div className="lg:pl-64 flex flex-col min-h-screen">
        <Topbar />

        <main className="flex-1 p-4 sm:p-6">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>

        <footer className="text-center text-xs text-slate-500 py-4 border-t">
          © {new Date().getFullYear()} NIYD LIBRARY SYSTEM
        </footer>
      </div>
    </div>
  );
}
