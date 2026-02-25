import { Link } from 'react-router-dom';
import { FiVideo, FiCalendar, FiShield, FiFileText } from 'react-icons/fi';

export default function Landing() {
  const features = [
    { icon: FiVideo, title: 'Video Consultations', desc: 'Secure, HIPAA-ready video calls with your doctor from anywhere.' },
    { icon: FiCalendar, title: 'Easy Booking', desc: 'Book and manage appointments 24/7 with instant confirmation.' },
    { icon: FiShield, title: 'Privacy First', desc: 'Your health data is encrypted and accessible only to you and your care team.' },
    { icon: FiFileText, title: 'Digital Records', desc: 'Prescriptions, lab reports, and medical history in one place.' },
  ];

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] py-20 sm:py-28 lg:py-36">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] tracking-tight">
              Virtual Healthcare, <span className="text-[#2563EB]">Real Care</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-[#64748B]">
              Connect with doctors, manage appointments, and access your medical records—all in one secure platform.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link to="/register" className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-[#2563EB] text-white font-semibold shadow-lg hover:bg-[#1d4ed8] hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5">
                Get Started
              </Link>
              <Link to="/login" className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-white text-[#2563EB] border-2 border-[#E2E8F0] font-semibold hover:bg-[#EFF6FF] hover:border-[#2563EB] transition-all duration-200 shadow-sm">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[#0F172A]">Why MedConnect?</h2>
          <p className="mt-2 text-center text-[#64748B] max-w-2xl mx-auto text-lg">Built for patients, doctors, pharmacists, and administrators.</p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="p-6 rounded-xl border-2 border-[#E2E8F0] bg-white hover:shadow-xl hover:border-[#2563EB]/30 transition-all duration-200 transform hover:-translate-y-1">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] flex items-center justify-center text-[#2563EB] shadow-sm">
                  <f.icon className="w-7 h-7" />
                </div>
                <h3 className="mt-5 font-bold text-[#0F172A] text-lg">{f.title}</h3>
                <p className="mt-2 text-sm text-[#64748B] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#2563EB] via-[#1d4ed8] to-[#1e40af] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold">Ready to take control of your health?</h2>
          <p className="mt-4 text-blue-100">Join thousands of users who trust MedConnect for their healthcare needs.</p>
          <Link to="/register" className="mt-8 inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-[#2563EB] font-semibold hover:bg-blue-50 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5">
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}
