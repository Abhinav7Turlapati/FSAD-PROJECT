import { NavLink } from 'react-router-dom';
import { FiActivity, FiCalendar, FiUsers, FiFileText, FiLayers, FiVideo, FiSettings, FiPackage, FiClipboard, FiBarChart2, FiUserPlus, FiShoppingCart } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const roleMenus = {
  patient: [
    { to: '/patient', label: 'Dashboard', icon: FiActivity },
    { to: '/patient/book', label: 'Book Appointment', icon: FiCalendar },
    { to: '/patient/doctors', label: 'Doctors', icon: FiUsers },
    { to: '/patient/records', label: 'Medical Records', icon: FiFileText },
    { to: '/patient/lab-reports', label: 'Lab Reports', icon: FiLayers },
    { to: '/patient/prescriptions', label: 'Prescriptions', icon: FiClipboard },
    { to: '/patient/consultation', label: 'Video Consultation', icon: FiVideo },
    { to: '/patient/cart', label: 'Pharmacy Cart', icon: FiShoppingCart },
  ],
  doctor: [
    { to: '/doctor', label: 'Dashboard', icon: FiActivity },
    { to: '/doctor/appointments', label: 'Appointments', icon: FiCalendar },
    { to: '/doctor/consultation', label: 'Consultation', icon: FiVideo },
    { to: '/doctor/diagnosis', label: 'Add Diagnosis', icon: FiFileText },
    { to: '/doctor/prescription', label: 'Generate Prescription', icon: FiClipboard },
  ],
  pharmacist: [
    { to: '/pharmacist', label: 'Dashboard', icon: FiActivity },
    { to: '/pharmacist/orders', label: 'Prescription Orders', icon: FiPackage },
    { to: '/pharmacist/medicines', label: 'Medicine Details', icon: FiLayers },
  ],
  admin: [
    { to: '/admin', label: 'Dashboard', icon: FiActivity },
    { to: '/admin/users', label: 'User Management', icon: FiUsers },
    { to: '/admin/statistics', label: 'Statistics', icon: FiBarChart2 },
    { to: '/admin/settings', label: 'Settings', icon: FiSettings },
  ],
};

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth();
  const menus = roleMenus[user?.role] || [];

  const nav = (
    <nav className="sidebar-scroll overflow-y-auto flex-1 py-4 px-3">
      <ul className="space-y-1">
        {menus.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.to.split('/').length <= 2}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                  ? 'bg-gradient-to-r from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB] font-semibold shadow-sm border-l-4 border-[#2563EB]'
                  : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                }`
              }
            >
              <item.icon className="w-5 h-5 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <>
      {/* Mobile overlay */}
      {open && <div className="fixed inset-0 bg-black/30 z-30 lg:hidden" aria-hidden onClick={onClose} />}
      <aside
        className={`fixed top-0 left-0 z-40 h-full w-64 bg-white border-r border-[#E2E8F0] flex flex-col transition-transform duration-200 ease-out shadow-lg lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="flex items-center h-16 px-4 border-b border-[#E2E8F0] bg-gradient-to-r from-white to-[#F8FAFC]">
          <NavLink to={user ? `/${user.role}` : '/'} className="font-bold text-[#2563EB] text-lg hover:text-[#1d4ed8] transition-colors">
            MedConnect
          </NavLink>
        </div>
        {nav}
      </aside>
    </>
  );
}
