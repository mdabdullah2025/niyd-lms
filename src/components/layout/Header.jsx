// src/components/layout/Header.jsx
import { Menu, Bell, LogOut, User } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useUIStore } from '../../store/uiStore';

export default function Header() {
  const { profile, logout } = useAuthStore();
  const { toggleSidebar } = useUIStore();

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4">
      <button onClick={toggleSidebar} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500">
        <Menu className="h-5 w-5" />
      </button>

      <div className="flex items-center gap-3">
        <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500">
          <Bell className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-blue-600" />
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-gray-900">
              {profile?.full_name || 'User'}
            </p>
          </div>
        </div>

        <button onClick={logout} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}