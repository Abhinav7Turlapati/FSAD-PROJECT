import { FiHeart, FiTarget, FiUsers } from 'react-icons/fi';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="text-4xl font-bold text-gray-900">About MedConnect</h1>
      <p className="mt-4 text-lg text-gray-600">
        MedConnect is a virtual healthcare platform designed to bridge the gap between patients and healthcare providers. 
        This is an academic frontend project demonstrating a modern, responsive healthcare SaaS UI.
      </p>
      <div className="mt-12 grid sm:grid-cols-3 gap-8">
        <div className="flex flex-col items-center text-center p-6 rounded-xl bg-primary-50">
          <FiTarget className="w-10 h-10 text-primary-600" />
          <h3 className="mt-3 font-semibold text-gray-900">Mission</h3>
          <p className="mt-1 text-sm text-gray-600">Make quality healthcare accessible through technology.</p>
        </div>
        <div className="flex flex-col items-center text-center p-6 rounded-xl bg-primary-50">
          <FiHeart className="w-10 h-10 text-primary-600" />
          <h3 className="mt-3 font-semibold text-gray-900">Values</h3>
          <p className="mt-1 text-sm text-gray-600">Privacy, accessibility, and user-first design.</p>
        </div>
        <div className="flex flex-col items-center text-center p-6 rounded-xl bg-primary-50">
          <FiUsers className="w-10 h-10 text-primary-600" />
          <h3 className="mt-3 font-semibold text-gray-900">For Everyone</h3>
          <p className="mt-1 text-sm text-gray-600">Patients, doctors, pharmacists, and admins.</p>
        </div>
      </div>
    </div>
  );
}
