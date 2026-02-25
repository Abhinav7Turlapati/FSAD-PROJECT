// Mock users for role-based login (academic / demo only)
export const MOCK_USERS = {
  admin: { id: '1', name: 'Admin User', email: 'admin@medconnect.demo', role: 'admin', avatar: null },
  doctor: { id: '2', name: 'Dr. Sarah Chen', email: 'doctor@medconnect.demo', role: 'doctor', avatar: null, specialty: 'General Physician' },
  patient: { id: '3', name: 'John Doe', email: 'patient@medconnect.demo', role: 'patient', avatar: null },
  pharmacist: { id: '4', name: 'Emily Watson', email: 'pharmacist@medconnect.demo', role: 'pharmacist', avatar: null },
};
