import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiMail, FiLock } from 'react-icons/fi';
import Button from '../components/ui/Button';

import { useAuth } from '../context/AuthContext';

const ROLE_REDIRECT = {
  admin: '/admin',
  doctor: '/doctor',
  patient: '/patient',
  pharmacist: '/pharmacist',
};

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const session = localStorage.getItem('medconnect_session');
    if (session) {
      const user = JSON.parse(session);
      navigate(ROLE_REDIRECT[user.role] || '/patient', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Invalid email or password');
      return;
    }

    setLoading(true);

    // Simulate network delay for UX
    setTimeout(() => {
      const result = login(email, password);

      if (!result.success) {
        setError(result.error || 'Invalid email or password');
        setLoading(false);
        return;
      }

      // Redirect by role
      const path = ROLE_REDIRECT[result.user.role] || '/patient';
      navigate(path, { replace: true });
    }, 600);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-[#F8FAFC]">
      <div className="w-full max-w-md">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] mb-4">
            <FiLock className="w-8 h-8 text-[#2563EB]" />
          </div>

          <h1 className="text-3xl font-bold text-[#0F172A]">
            Welcome to MedConnect
          </h1>
          <p className="mt-2 text-[#64748B']">
            Sign in with your email and password
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border-2 border-[#E2E8F0] shadow-xl p-6 sm:p-8 space-y-5"
        >
          {error && (
            <div className="p-3 rounded-lg bg-red-50 border-2 border-red-200 text-red-700 text-sm font-medium">
              {error}
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-2">
              Email
            </label>

            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-3 border-2 border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-2">
              Password
            </label>

            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 border-2 border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
                required
              />
            </div>
          </div>

          {/* Submit */}
          <Button type="submit" className="w-full py-3.5" disabled={loading}>
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Signing in...
              </span>
            ) : (
              'Sign In'
            )}
          </Button>

          <p className="text-center text-sm text-[#64748B]">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="text-[#2563EB] font-semibold hover:underline"
            >
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}