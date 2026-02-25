import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  FiCalendar,
  FiFileText,
  FiVideo,
  FiArrowRight,
  FiSearch,
} from 'react-icons/fi';

import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/cards/StatCard';
import AppointmentCard from '../../components/cards/AppointmentCard';
import { MOCK_APPOINTMENTS } from '../../data';
import { DISEASE_SPECIALIZATION_MAP, getRecommendedSpecialization } from '../../data/diseaseMap';
import { PREDEFINED_DOCTORS } from '../../data/doctors';
import { saveAppointment, getAppointments, cancelAppointment } from '../../utils/appointmentStorage';
import { getPrescriptions } from '../../utils/prescriptionStorage';
import Modal from '../../components/ui/Modal';

export default function PatientDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // ✅ Disease search state
  const [diseaseSearch, setDiseaseSearch] = useState('');
  const [recommendedDoctors, setRecommendedDoctors] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  // ✅ Appointment storage & Modal States
  const [appointmentsList, setAppointmentsList] = useState([]);
  const [prescriptionsCount, setPrescriptionsCount] = useState(0);

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedDoctorToBook, setSelectedDoctorToBook] = useState(null);
  const [bookingForm, setBookingForm] = useState({ date: '', time: '', problem: '', type: 'video' });

  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedAppointmentDetail, setSelectedAppointmentDetail] = useState(null);

  // Fetch live appointments
  useEffect(() => {
    loadAppointments();
  }, [user]);

  const loadAppointments = () => {
    if (!user) return;
    const allAppointments = getAppointments() || [];
    const allPrescriptions = getPrescriptions() || [];

    // More robust matching: safely check names ignoring cases/whitespaces
    const normalize = str => (str || '').toLowerCase().trim();
    const currentUserName = normalize(user?.name);

    const userApts = allAppointments.filter((a) => normalize(a.patientName) === currentUserName || normalize(a.patientName) === "patient");
    setAppointmentsList(userApts.reverse());

    const userRxs = allPrescriptions.filter((r) => normalize(r.patientName) === currentUserName || normalize(r.patientName) === "patient");
    setPrescriptionsCount(userRxs.length);
  };

  const myAppointments = appointmentsList.slice(0, 3);

  // ✅ Search handler
  const handleDoctorSearch = () => {
    if (!diseaseSearch.trim()) {
      setRecommendedDoctors([]);
      setHasSearched(false);
      return;
    }

    setHasSearched(true);
    const query = diseaseSearch.toLowerCase().trim();
    const detectedSpecialization = getRecommendedSpecialization(query);

    let results = [];
    if (detectedSpecialization) {
      results = PREDEFINED_DOCTORS.filter(doc => doc.specialization === detectedSpecialization);
    } else {
      results = PREDEFINED_DOCTORS.filter(doc =>
        doc.name.toLowerCase().includes(query) ||
        doc.specialization.toLowerCase().includes(query) ||
        doc.hospital.toLowerCase().includes(query)
      );
    }
    setRecommendedDoctors(results);
  };

  // ✅ Book inline appointment handler (Opens Modal)
  const handleBookAppointment = (doctor) => {
    setSelectedDoctorToBook(doctor);
    setIsBookingModalOpen(true);
  };

  const submitBooking = (e) => {
    e.preventDefault();
    const appointment = {
      doctorId: selectedDoctorToBook.id,
      doctorName: selectedDoctorToBook.name,
      specialization: selectedDoctorToBook.specialization,
      patientName: user?.name, // Use precise context name
      date: bookingForm.date,
      time: bookingForm.time,
      problem: bookingForm.problem,
      type: bookingForm.type,
      status: "scheduled",
    };

    saveAppointment(appointment);
    alert(`Appointment successfully booked with ${selectedDoctorToBook.name} on ${bookingForm.date}!`);

    // Clear & close
    setIsBookingModalOpen(false);
    setBookingForm({ date: '', time: '', problem: '', type: 'video' });
    setDiseaseSearch('');
    setHasSearched(false);
    setRecommendedDoctors([]);
    loadAppointments(); // Refresh dashboard
  };

  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-[#EFF6FF] to-[#DBEAFE] rounded-xl p-6 border border-[#BFDBFE]">
        <h1 className="text-3xl font-bold text-[#0F172A]">
          Welcome back, {user?.name?.split(' ')[0]}
        </h1>
        <p className="text-[#64748B] mt-2 text-lg">
          Here's your health overview.
        </p>
      </div>

      {/* ✅ Doctor Recommendation Search */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-md p-6">
        <h2 className="text-xl font-bold text-[#0F172A] mb-2">
          Find the Right Doctor
        </h2>

        <p className="text-[#64748B] mb-4">
          Enter your symptom or disease and we’ll recommend the correct specialist.
        </p>

        <div className="flex gap-3">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />

            <input
              type="text"
              placeholder="e.g., acne, chest pain, headache..."
              value={diseaseSearch}
              onChange={(e) => setDiseaseSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB]"
            />
          </div>

          <button
            onClick={handleDoctorSearch}
            className="bg-[#2563EB] text-white px-5 rounded-lg font-semibold hover:bg-[#1d4ed8] transition"
          >
            Search
          </button>
        </div>

        {/* ✅ Recommended Doctors Inline Results */}
        {hasSearched && (
          <div className="mt-6 border-t border-[#E2E8F0] pt-6">
            <h3 className="text-lg font-semibold text-[#0F172A] mb-4">
              Recommended Doctors
            </h3>
            {recommendedDoctors.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-4">
                {recommendedDoctors.map((doc) => (
                  <div key={doc.id} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 border border-[#E2E8F0] rounded-lg hover:border-[#BFDBFE] hover:bg-[#EFF6FF] transition bg-gray-50/50">
                    <img src={doc.profileImage} alt={doc.name} className="w-14 h-14 rounded-full border bg-white object-cover shadow-sm" />
                    <div className="flex-1 w-full">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-[#0F172A]">{doc.name}</h4>
                        {getRecommendedSpecialization(diseaseSearch) && doc.specialization === getRecommendedSpecialization(diseaseSearch) && (
                          <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold ml-2 shrink-0">
                            Match
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-semibold text-[#2563EB]">{doc.specialization}</p>
                      <p className="text-xs text-[#64748B] mt-1 line-clamp-1">{doc.hospital}</p>
                    </div>

                    <button
                      onClick={() => handleBookAppointment(doc)}
                      className="mt-2 sm:mt-0 w-full sm:w-auto bg-[#10B981] text-white text-sm px-4 py-2 rounded-lg font-semibold shadow hover:bg-[#059669] transition shrink-0"
                    >
                      Book
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                <p className="text-[#64748B]">No doctors found for "{diseaseSearch}".</p>
                <p className="text-sm text-gray-500 mt-1">Try a different symptom or disease.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Stats Section */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Upcoming Appointments"
          value={
            appointmentsList.filter((a) => a.status === 'scheduled').length
          }
          icon={FiCalendar}
        />

        <StatCard
          title="Medical Records"
          value="12"
          icon={FiFileText}
          subtitle="Documents"
        />

        <StatCard
          title="Video Consultations"
          value="3"
          icon={FiVideo}
          subtitle="This month"
        />

        <StatCard
          title="Prescriptions"
          value={prescriptionsCount}
          icon={FiFileText}
          subtitle="Active"
        />
      </div>

      {/* Recent Appointments */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-md overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E2E8F0] bg-gradient-to-r from-white to-[#F8FAFC] flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-[#0F172A]">
            Recent Appointments
          </h2>

          <Link
            to="/patient/book"
            className="inline-flex items-center gap-2 text-[#2563EB] font-semibold hover:text-[#1d4ed8] transition-colors"
          >
            Book new <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="p-6">
          {myAppointments.length === 0 ? (
            <div className="text-center py-16">
              <FiCalendar className="w-16 h-16 mx-auto text-[#E2E8F0] mb-4" />
              <p className="text-[#64748B]">
                No appointments yet.{' '}
                <Link
                  to="/patient/book"
                  className="text-[#2563EB] hover:underline font-semibold"
                >
                  Book one now
                </Link>.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {myAppointments.map((apt) => (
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

      {/* ✅ Booking Modal */}
      <Modal open={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} title="Book Appointment">
        {selectedDoctorToBook && (
          <form onSubmit={submitBooking} className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg flex items-center gap-3">
              <img src={selectedDoctorToBook.profileImage} alt="" className="w-12 h-12 rounded-full border bg-white" />
              <div>
                <p className="font-bold text-slate-900">{selectedDoctorToBook.name}</p>
                <p className="text-sm text-blue-600">{selectedDoctorToBook.specialization}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1 text-slate-700">Date</label>
                <input type="date" required value={bookingForm.date} onChange={e => setBookingForm({ ...bookingForm, date: e.target.value })} className="w-full border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1 text-slate-700">Time</label>
                <input type="time" required value={bookingForm.time} onChange={e => setBookingForm({ ...bookingForm, time: e.target.value })} className="w-full border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 text-slate-700">Consultation Type</label>
              <select value={bookingForm.type} onChange={e => setBookingForm({ ...bookingForm, type: e.target.value })} className="w-full border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500">
                <option value="video">Video Consultation</option>
                <option value="in-person">In-person Visit</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1 text-slate-700">Problem / Symptoms</label>
              <textarea required value={bookingForm.problem} onChange={e => setBookingForm({ ...bookingForm, problem: e.target.value })} className="w-full border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500" rows="3" placeholder="Briefly describe your symptoms..."></textarea>
            </div>
            <div className="pt-2">
              <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700 transition">Confirm Booking</button>
            </div>
          </form>
        )}
      </Modal>

      {/* ✅ Details Modal */}
      <Modal open={isDetailsModalOpen} onClose={() => setIsDetailsModalOpen(false)} title="Appointment Details">
        {selectedAppointmentDetail && (
          <div className="space-y-4 text-slate-800">
            <div className="border-b pb-4">
              <h4 className="font-bold text-xl">{selectedAppointmentDetail.doctorName}</h4>
              <p className="text-slate-500 font-medium">{selectedAppointmentDetail.specialization}</p>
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
                <p className="font-semibold capitalize">{selectedAppointmentDetail.type === 'video' ? 'Video Consultation' : 'In-person'}</p>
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
            {selectedAppointmentDetail.status === 'scheduled' && (
              <div className="pt-4 border-t mt-4">
                <button
                  onClick={() => {
                    if (window.confirm('Are you sure you want to cancel this appointment?')) {
                      cancelAppointment(selectedAppointmentDetail.id);
                      setIsDetailsModalOpen(false);
                      loadAppointments();
                    }
                  }}
                  className="w-full bg-red-50 border border-red-200 text-red-600 p-2.5 rounded-lg font-bold hover:bg-red-100 transition">
                  Cancel Appointment
                </button>
              </div>
            )}
          </div>
        )}
      </Modal>

    </div>
  );
}