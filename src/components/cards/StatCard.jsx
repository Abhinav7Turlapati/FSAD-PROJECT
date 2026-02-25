export default function StatCard({ title, value, icon: Icon, trend, subtitle, className = '' }) {
  return (
    <div className={`bg-white rounded-xl border border-[#E2E8F0] shadow-md hover:shadow-lg transition-all duration-200 p-6 ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-[#64748B] uppercase tracking-wide">{title}</p>
          <p className="mt-2 text-3xl font-bold text-[#0F172A]">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-[#64748B]">{subtitle}</p>}
          {trend && <p className="mt-2 text-xs text-[#10B981] font-semibold flex items-center gap-1">
            <span>↑</span> {trend}
          </p>}
        </div>
        {Icon && (
          <div className="p-3 rounded-xl bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] text-[#2563EB] shadow-sm">
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>
    </div>
  );
}
