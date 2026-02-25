import { useState } from 'react';
import { FiVideo, FiUser, FiFileText } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

export default function ConsultationScreen() {
  const [activeTab, setActiveTab] = useState('video');

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Consultation</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex border-b border-gray-100">
            <button type="button" onClick={() => setActiveTab('video')} className={`px-4 py-3 text-sm font-medium ${activeTab === 'video' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500'}`}>
              Video
            </button>
            <button type="button" onClick={() => setActiveTab('notes')} className={`px-4 py-3 text-sm font-medium ${activeTab === 'notes' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500'}`}>
              Notes
            </button>
          </div>
          {activeTab === 'video' && (
            <div className="aspect-video bg-gray-900 flex items-center justify-center text-white/70">
              <FiVideo className="w-16 h-16" />
              <span className="ml-2">Mock video call</span>
            </div>
          )}
          {activeTab === 'notes' && (
            <div className="p-6">
              <textarea placeholder="Consultation notes..." className="w-full h-40 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            </div>
          )}
        </div>
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-100 p-4">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <FiUser className="w-5 h-5" /> Patient
            </h3>
            <p className="mt-2 text-gray-600">John Doe</p>
            <p className="text-sm text-gray-500">Appointment: Feb 22, 2025 · 10:00 AM</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-4">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <FiFileText className="w-5 h-5" /> Quick actions
            </h3>
            <div className="mt-3 space-y-2">
              <Link to="/doctor/diagnosis"><Button variant="secondary" className="w-full justify-center">Add Diagnosis</Button></Link>
              <Link to="/doctor/prescription"><Button className="w-full justify-center">Generate Prescription</Button></Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
