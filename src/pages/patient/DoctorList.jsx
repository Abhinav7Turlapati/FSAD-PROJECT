import { Link } from 'react-router-dom';
import { PREDEFINED_DOCTORS } from '../../data/doctors';
import StatusBadge from '../../components/ui/StatusBadge';
import Button from '../../components/ui/Button';
import { FiStar } from 'react-icons/fi';

export default function DoctorList() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Our Doctors</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PREDEFINED_DOCTORS.map((doc) => (
          <div key={doc.id} className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all p-6">
            <div className="flex items-start gap-4">
              <img src={doc.profileImage} alt={doc.name} className="w-14 h-14 rounded-full border bg-white object-cover shadow-sm shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900">{doc.name}</h3>
                <p className="text-sm text-gray-600">{doc.specialization}</p>
                <p className="text-sm text-gray-500 mt-1">{doc.experience} years experience</p>
                <span className="inline-flex items-center gap-1 mt-2 text-amber-600 text-sm">
                  <FiStar className="w-4 h-4 fill-amber-400" /> {doc.rating}
                </span>
                <div className="mt-3 flex items-center gap-2">
                  <StatusBadge status="active" />
                  <Link to="/patient/book">
                    <Button variant="secondary" className="text-sm py-1.5">Book</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
