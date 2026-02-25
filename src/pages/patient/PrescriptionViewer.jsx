import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getPrescriptions } from '../../utils/prescriptionStorage';
import { addToCart } from '../../utils/cartStorage';
import StatusBadge from '../../components/ui/StatusBadge';
import Button from '../../components/ui/Button';
import { FiFileText, FiCalendar, FiShoppingCart } from 'react-icons/fi';

export default function PrescriptionViewer() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [mine, setMine] = useState([]);

  useEffect(() => {
    if (user) {
      const all = getPrescriptions();
      const normalize = str => (str || '').toLowerCase().trim();
      const myRxs = all.filter(rx => normalize(rx.patientName) === normalize(user.name) || normalize(rx.patientName) === "patient");
      setMine(myRxs.reverse());
    }
  }, [user]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">My Prescriptions</h1>
      <div className="space-y-4">
        {mine.map((rx) => (
          <div key={rx.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                  <FiFileText className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Prescription #{rx.id.toUpperCase()}</p>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <FiCalendar className="w-4 h-4" /> {rx.date} · {rx.doctorName}
                  </p>
                </div>
              </div>
              <StatusBadge status={rx.status} />
            </div>
            <div className="px-6 py-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Medications</p>
              <ul className="space-y-2">
                {rx.items.map((item, i) => (
                  <li key={i} className="flex justify-between text-sm">
                    <span className="text-gray-900">{item.name}</span>
                    <span className="text-gray-600">Qty: {item.qty} · {item.dosage}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end">
              <Button
                onClick={() => {
                  addToCart(rx.items, user?.name);
                  navigate('/patient/cart');
                }}
                className="flex items-center gap-2"
              >
                <FiShoppingCart className="w-4 h-4" /> Buy Medicines
              </Button>
            </div>
          </div>
        ))
        }
        {mine.length === 0 && (
          <div className="text-center py-12 text-gray-500 bg-white rounded-xl shadow-sm border">
            <FiFileText className="w-12 h-12 mx-auto text-gray-300 mb-3" />
            <p>No prescriptions found for your account.</p>
          </div>
        )}
      </div>
    </div>
  );
}
