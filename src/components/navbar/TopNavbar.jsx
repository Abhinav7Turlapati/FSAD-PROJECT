import { useState } from 'react';
import { FiMenu, FiBell, FiLogOut, FiUser } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';

export default function TopNavbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between h-16 px-4 bg-white border-b border-gray-200 lg:px-6">
      <button type="button" onClick={onMenuClick} className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 lg:hidden" aria-label="Menu">
        <FiMenu className="w-6 h-6" />
      </button>
      <div className="flex-1 lg:flex-none" />
      <div className="flex items-center gap-2">
        <div className="relative">
          <button type="button" onClick={() => setNotifOpen((o) => !o)} className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 relative" aria-label="Notifications">
            <FiBell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          {notifOpen && (
            <>
              <div className="fixed inset-0 z-10" aria-hidden onClick={() => setNotifOpen(false)} />
              <div className="absolute right-0 mt-1 w-72 py-2 bg-white rounded-xl shadow-lg border border-gray-100 z-20">
                <p className="px-4 py-2 text-sm font-medium text-gray-700">Notifications</p>
                <p className="px-4 py-3 text-sm text-gray-500">No new notifications</p>
              </div>
            </>
          )}
        </div>
        <div className="relative">
          <button type="button" onClick={() => setDropdownOpen((o) => !o)} className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100">
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
              <FiUser className="w-4 h-4 text-primary-600" />
            </div>
            <span className="hidden sm:block text-sm font-medium text-gray-700 truncate max-w-[140px]" title={user?.name}>{user?.name}</span>
          </button>
          {dropdownOpen && (
            <>
              <div className="fixed inset-0 z-10" aria-hidden onClick={() => setDropdownOpen(false)} />
              <div className="absolute right-0 mt-1 w-52 py-2 bg-white rounded-xl shadow-lg border border-gray-100 z-20">
                <p className="px-4 py-1 text-xs text-gray-500 uppercase tracking-wider">Signed in as</p>
                <p className="px-4 py-1 text-sm font-medium text-gray-900 truncate">{user?.name}</p>
                <p className="px-4 py-1 text-sm text-gray-500 truncate">{user?.email}</p>
                <hr className="my-2 border-gray-100" />
                <button type="button" onClick={handleLogout} className="flex w-full items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg mx-1">
                  <FiLogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
