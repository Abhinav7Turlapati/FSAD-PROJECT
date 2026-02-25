import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PREDEFINED_DOCTORS } from '../../data/doctors';
import { saveAppointment } from '../../utils/appointmentStorage';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/ui/StatusBadge';
import { FiCalendar, FiStar } from 'react-icons/fi';

export default function BookAppointment() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [problem, setProblem] = useState('');
  const [type, setType] = useState('video');
  const [booked, setBooked] = useState(false);

  const handleBook = (e) => {
    e.preventDefault();
    if (!selected || !date || !time) return;

    const appointment = {
      doctorId: selected.id,
      doctorName: selected.name,
      specialization: selected.specialization,
      patientName: user?.name,
      date,
      time,
      problem,
      type,
      status: "scheduled",
    };

    saveAppointment(appointment);
    setBooked(true);
    setTimeout(() => navigate('/patient'), 1500);
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Book an Appointment</h1>
      {!booked ? (
        <>
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Select a Doctor</h2>
              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                {PREDEFINED_DOCTORS.map((doc) => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => setSelected(doc)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${selected?.id === doc.id ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-primary-200'
                      }`}
                  >
                    <div className="flex items-center gap-4">
                      <img src={doc.profileImage} alt="" className="w-12 h-12 rounded-full border bg-white flex-shrink-0" />
                      <div className="flex-1">
                        <p className="font-bold text-gray-900">{doc.name}</p>
                        <p className="text-sm font-semibold text-primary-600">{doc.specialization}</p>
                        <span className="inline-flex items-center gap-1 mt-1 text-sm text-amber-600 font-medium">
                          <FiStar className="w-4 h-4 fill-amber-400" /> {doc.rating}
                        </span>
                      </div>
                      <StatusBadge status="active" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Date & Time</h2>
              <form onSubmit={handleBook} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Date</label>
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().slice(0, 10)} className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Time</label>
                  <select value={time} onChange={(e) => setTime(e.target.value)} className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" required>
                    <option value="">Select time</option>
                    {['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1 text-slate-700">Consultation Type</label>
                  <select value={type} onChange={e => setType(e.target.value)} className="w-full border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500">
                    <option value="video">Video Consultation</option>
                    <option value="in-person">In-person Visit</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1 text-slate-700">Problem / Symptoms</label>
                  <textarea required value={problem} onChange={e => setProblem(e.target.value)} className="w-full border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500" rows="3" placeholder="Briefly describe your symptoms..."></textarea>
                </div>

                {selected && <p className="text-sm text-blue-600 bg-blue-50 p-3 rounded-lg border border-blue-100">Booking with <strong>{selected.name} ({selected.specialization})</strong></p>}
                <Button type="submit" disabled={!selected || !date || !time} className="w-full">Confirm Booking</Button>
              </form>
            </div>
          </div>
        </>
      ) : (
        <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
          <p className="text-lg font-semibold text-green-800">Appointment booked successfully!</p>
          <p className="text-green-700 mt-1">Redirecting to dashboard...</p>
        </div>
      )}
    </div>
  );
}
