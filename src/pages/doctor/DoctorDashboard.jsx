import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FiCalendar, FiUsers, FiVideo, FiClipboard } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/cards/StatCard';
import AppointmentCard from '../../components/cards/AppointmentCard';
import { getAppointments } from '../../utils/appointmentStorage';
import { getPrescriptions } from '../../utils/prescriptionStorage';
import Modal from '../../components/ui/Modal';

export default function DoctorDashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [prescriptionsCount, setPrescriptionsCount] = useState(0);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedAppointmentDetail, setSelectedAppointmentDetail] = useState(null);

  useEffect(() => {
    loadAppointments();
  }, [user]);

  const loadAppointments = () => {
    if (!user) return;
    const allApts = getAppointments() || [];
    const allRxs = getPrescriptions() || [];

    const docApts = allApts.filter((a) => a.doctorName === user?.name);
    setAppointments(docApts.reverse());

    const docRxs = allRxs.filter((r) => r.doctorName === user?.name);
    setPrescriptionsCount(docRxs.length);
  };

  const todayAppointments = appointments.slice(0, 4);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome, {user?.name}</h1>
        <p className="text-gray-600 mt-1">Here's your schedule and overview.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Today's Appointments" value={todayAppointments.filter((a) => a.status === 'scheduled').length} icon={FiCalendar} />
        <StatCard title="Total Patients" value="24" icon={FiUsers} />
        <StatCard title="Video Consultations" value="8" icon={FiVideo} subtitle="This week" />
        <StatCard title="Prescriptions" value={prescriptionsCount} icon={FiClipboard} subtitle="Total Issued" />
      </div>
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-gray-900">Upcoming Appointments</h2>
          <Link to="/doctor/appointments" className="text-primary-600 font-medium hover:underline">View all</Link>
        </div>
        <div className="p-6">
          {todayAppointments.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <FiCalendar className="w-12 h-12 mx-auto text-gray-300 mb-3" />
              <p>No upcoming appointments.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {todayAppointments.map((apt) => (
                <AppointmentCard
                  key={apt.id || Math.random()}
                  appointment={apt}
                  onAction={(appointment) => {
                    setSelectedAppointmentDetail(appointment);
                    setIsDetailsModalOpen(true);
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ✅ Details Modal */}
      <Modal open={isDetailsModalOpen} onClose={() => setIsDetailsModalOpen(false)} title="Appointment Details">
        {selectedAppointmentDetail && (
          <div className="space-y-4 text-slate-800">
            <div className="border-b pb-4">
              <h4 className="font-bold text-xl">{selectedAppointmentDetail.patientName}</h4>
              <p className="text-slate-500 font-medium">Patient</p>
            </div>
            <div className="grid grid-cols-2 gap-y-4">
              <div>
                <p className="text-sm text-slate-500">Date</p>
                <p className="font-semibold">{selectedAppointmentDetail.date}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Time</p>
                <p className="font-semibold">{selectedAppointmentDetail.time}</p>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-slate-500">Consultation Type</p>
                <p className="font-semibold capitalize">{selectedAppointmentDetail.type === 'video' ? 'Video Consultation' : selectedAppointmentDetail.type || 'In-person'}</p>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-slate-500">Problem / Symptoms description</p>
                <p className="p-3 bg-slate-50 rounded-lg mt-1 text-sm border">{selectedAppointmentDetail.problem || "No description provided."}</p>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-slate-500 mb-1">Status</p>
                <span className={`px-3 py-1 text-xs font-bold rounded-full capitalize ${selectedAppointmentDetail.status === 'scheduled' ? 'bg-blue-100 text-blue-700' : selectedAppointmentDetail.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>
                  {selectedAppointmentDetail.status}
                </span>
              </div>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
}
