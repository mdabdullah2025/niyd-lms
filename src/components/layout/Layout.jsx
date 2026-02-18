import Sidebar from "./Sidebar";
import Topbar from ".––––/Topbar";
import Dashboard from "../pages/Dashboard";

function Layout() {
  try {
    return (
      <div className="h-screen flex bg-gray-100 overflow-hidden">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Area */}
        <div className="flex flex-col flex-1">

          {/* Header */}
          <Topbar />

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto p-6">
            <Dashboard />
          </main>

        </div>
      </div>
    );
  } catch (error) {
    console.error("Layout Error:", error);
    return <div>Layout failed</div>;
  }
}

export default Layout;
