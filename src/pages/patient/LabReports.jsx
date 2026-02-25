import { MOCK_LAB_REPORTS } from '../../data';
import StatusBadge from '../../components/ui/StatusBadge';
import { FiLayers, FiDownload } from 'react-icons/fi';

export default function LabReports() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Lab Reports</h1>
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Test Name</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Result</th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {MOCK_LAB_REPORTS.map((report) => (
              <tr key={report.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-2">
                    <FiLayers className="w-4 h-4 text-gray-400" />
                    {report.testName}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{report.date}</td>
                <td className="px-6 py-4"><StatusBadge status={report.status} /></td>
                <td className="px-6 py-4 text-sm text-gray-700">{report.result || '—'}</td>
                <td className="px-6 py-4 text-right">
                  {report.status === 'completed' && (
                    <button type="button" className="inline-flex items-center gap-1 text-primary-600 hover:underline text-sm">
                      <FiDownload className="w-4 h-4" /> Download
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
