import { MOCK_PRESCRIPTIONS } from '../../data';
import StatusBadge from '../../components/ui/StatusBadge';
import Button from '../../components/ui/Button';

export default function PrescriptionOrders() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Prescription Orders</h1>
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Patient</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Doctor</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {MOCK_PRESCRIPTIONS.map((rx) => (
                <tr key={rx.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{rx.patientName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{rx.doctorName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{rx.date}</td>
                  <td className="px-6 py-4"><StatusBadge status={rx.status} /></td>
                  <td className="px-6 py-4 text-right">
                    {rx.status === 'pending' && <Button variant="secondary" className="text-sm">Dispense</Button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
