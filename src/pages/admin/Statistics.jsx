import { FiUsers, FiCalendar, FiVideo, FiPackage } from 'react-icons/fi';

const stats = [
  { label: 'Total Users', value: '0', icon: FiUsers, color: 'bg-blue-500' },
  { label: 'Appointments (Month)', value: '0', icon: FiCalendar, color: 'bg-green-500' },
  { label: 'Video Consultations', value: '0', icon: FiVideo, color: 'bg-purple-500' },
  { label: 'Prescriptions Fulfilled', value: '0', icon: FiPackage, color: 'bg-amber-500' },
];

export default function Statistics() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Platform Statistics</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className={`w-12 h-12 rounded-xl ${s.color} flex items-center justify-center text-white mb-4`}>
              <s.icon className="w-6 h-6" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
            <p className="text-sm text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Usage overview (mock)</h2>
        <div className="h-48 flex items-center justify-center bg-gray-50 rounded-lg text-gray-500">
          Chart placeholder — connect to analytics API for real data
        </div>
      </div>
    </div>
  );
}
