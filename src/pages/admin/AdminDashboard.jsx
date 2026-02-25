import { FiUsers, FiActivity, FiCalendar, FiTrendingUp } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/cards/StatCard';

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-1">Platform overview and key metrics.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Users" value="0" icon={FiUsers} trend="+0% this month" />
        <StatCard title="Active Sessions" value="0" icon={FiActivity} />
        <StatCard title="Appointments Today" value="0" icon={FiCalendar} />
        <StatCard title="Revenue (Mock)" value="0/-" icon={FiTrendingUp} trend="+0%" />
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent activity</h2>
          <div className="space-y-3 text-sm text-gray-600">
            <p>• New patient registration — 2 hours ago</p>
            <p>• Prescription dispensed — 3 hours ago</p>
            <p>• Video consultation completed — 5 hours ago</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick links</h2>
          <div className="flex flex-wrap gap-2">
            <a href="/admin/users" className="px-4 py-2 bg-primary-50 text-primary-700 rounded-lg font-medium hover:bg-primary-100">User Management</a>
            <a href="/admin/statistics" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200">Statistics</a>
            <a href="/admin/settings" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200">Settings</a>
          </div>
        </div>
      </div>
    </div>
  );
}
