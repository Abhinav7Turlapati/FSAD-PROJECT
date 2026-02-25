import StatusBadge from '../ui/StatusBadge';
import { FiCalendar, FiUser, FiVideo } from 'react-icons/fi';

export default function AppointmentCard({ appointment, onAction }) {
  const { patientName, doctorName, date, time, status, type } = appointment;
  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-md hover:shadow-lg transition-all duration-200 p-5 hover:border-[#2563EB]/30">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2 flex-1">
          <p className="font-semibold text-[#0F172A] text-lg">{doctorName || patientName}</p>
          <p className="text-sm text-[#64748B] flex items-center gap-2">
            <FiUser className="w-4 h-4 text-[#2563EB]" /> {patientName || doctorName}
          </p>
          <p className="text-sm text-[#64748B] flex items-center gap-2">
            <FiCalendar className="w-4 h-4 text-[#2563EB]" /> {date} · {time}
          </p>
          {type && (
            <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B] bg-[#F8FAFC] px-2 py-1 rounded-md">
              <FiVideo className="w-3.5 h-3.5 text-[#2563EB]" /> {type === 'video' ? 'Video Consultation' : 'In-person'}
            </span>
          )}
        </div>
        <div className="flex flex-col items-end gap-2">
          <StatusBadge status={status} />
          {onAction && (
            <button type="button" onClick={() => onAction(appointment)} className="text-sm font-semibold text-[#2563EB] hover:text-[#1d4ed8] transition-colors">
              View Details
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
