const statusStyles = {
  scheduled: 'bg-primary-50 text-primary-700 border-primary-200',
  completed: 'bg-green-50 text-green-700 border-green-200',
  cancelled: 'bg-red-50 text-red-700 border-red-200',
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  dispensed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  active: 'bg-green-50 text-green-700 border-green-200',
  inactive: 'bg-gray-100 text-gray-600 border-gray-200',
};

export default function StatusBadge({ status, className = '' }) {
  const style = statusStyles[status?.toLowerCase()] || 'bg-gray-100 text-gray-700 border-gray-200';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${style} ${className}`}>
      {status}
    </span>
  );
}
