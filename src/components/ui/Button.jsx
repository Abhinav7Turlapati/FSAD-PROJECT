export default function Button({ children, variant = 'primary', className = '', disabled, ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';
  const variants = {
    primary: 'bg-[#2563EB] text-white hover:bg-[#1d4ed8] focus:ring-[#2563EB] shadow-md hover:shadow-lg transform hover:-translate-y-0.5',
    secondary: 'bg-white text-[#2563EB] border-2 border-[#E2E8F0] hover:bg-[#EFF6FF] hover:border-[#2563EB] focus:ring-[#2563EB] shadow-sm',
    ghost: 'bg-transparent text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A] focus:ring-gray-300',
    danger: 'bg-[#EF4444] text-white hover:bg-[#DC2626] focus:ring-red-500 shadow-md hover:shadow-lg',
  };
  return (
    <button className={`${base} ${variants[variant] || variants.primary} ${className}`} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
