import { getAppointments } from '../../utils/appointmentStorage';
import { useAuth } from '../../context/AuthContext';
import { useEffect, useState } from 'react';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';

export default function AppointmentList() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (user) {
      const all = getAppointments();
      setAppointments(all.filter((a) => a.doctorName === user?.name).reverse());
    }
  }, [user]);

  const columns = [
    { key: 'patientName', label: 'Patient', searchable: true },
    { key: 'date', label: 'Date', searchable: true },
    { key: 'time', label: 'Time' },
    { key: 'type', label: 'Type' },
    { key: 'status', label: 'Status', render: (val) => <StatusBadge status={val} /> },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Appointments</h1>
      <DataTable columns={columns} data={appointments} searchPlaceholder="Search by patient or date..." emptyMessage="No appointments found." />
    </div>
  );
}
