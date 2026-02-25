import { MOCK_MEDICAL_RECORDS } from '../../data';
import { FiFileText, FiCalendar } from 'react-icons/fi';

export default function MedicalRecords() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Medical Records</h1>
      <div className="space-y-4">
        {MOCK_MEDICAL_RECORDS.map((record) => (
          <div key={record.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
                  <FiFileText className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{record.type}</h3>
                  <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                    <FiCalendar className="w-4 h-4" /> {record.date}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">{record.doctor}</p>
                  <p className="mt-2 text-gray-700">{record.summary}</p>
                </div>
              </div>
              <button type="button" className="text-sm font-medium text-primary-600 hover:underline">View details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
