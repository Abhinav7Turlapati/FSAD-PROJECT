import { FiPackage, FiClipboard, FiTrendingUp } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/cards/StatCard';
import { MOCK_PRESCRIPTIONS } from '../../data';

export default function PharmacistDashboard() {
  const { user } = useAuth();
  const pending = MOCK_PRESCRIPTIONS.filter((p) => p.status === 'pending').length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome, {user?.name}</h1>
        <p className="text-gray-600 mt-1">Pharmacy dashboard overview.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Pending Orders" value={pending} icon={FiClipboard} />
        <StatCard title="Dispensed Today" value="7" icon={FiPackage} />
        <StatCard title="Total Orders" value={MOCK_PRESCRIPTIONS.length} icon={FiPackage} />
        <StatCard title="Stock Alerts" value="2" icon={FiTrendingUp} subtitle="Low stock" />
      </div>
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent prescription orders</h2>
        <div className="space-y-3">
          {MOCK_PRESCRIPTIONS.slice(0, 3).map((rx) => (
            <div key={rx.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
              <div>
                <p className="font-medium text-gray-900">{rx.patientName}</p>
                <p className="text-sm text-gray-500">{rx.date} · {rx.doctorName}</p>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${rx.status === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>
                {rx.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
