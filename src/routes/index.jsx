import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate, RouterProvider, Outlet } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import DashboardLayout from '../layouts/DashboardLayout';
import PublicLayout from '../layouts/PublicLayout';
import ProtectedRoute from './ProtectedRoute';

const Landing = lazy(() => import('../pages/Landing'));
const About = lazy(() => import('../pages/About'));
const Doctors = lazy(() => import('../pages/Doctors'));
const Achievements = lazy(() => import('../pages/Achievements'));
const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));

const PatientDashboard = lazy(() => import('../pages/patient/PatientDashboard'));
const BookAppointment = lazy(() => import('../pages/patient/BookAppointment'));
const DoctorList = lazy(() => import('../pages/patient/DoctorList'));
const MedicalRecords = lazy(() => import('../pages/patient/MedicalRecords'));
const LabReports = lazy(() => import('../pages/patient/LabReports'));
const PrescriptionViewer = lazy(() => import('../pages/patient/PrescriptionViewer'));
const VideoConsultation = lazy(() => import('../pages/patient/VideoConsultation'));
const PharmacyCart = lazy(() => import('../pages/patient/PharmacyCart'));

const DoctorDashboard = lazy(() => import('../pages/doctor/DoctorDashboard'));
const AppointmentList = lazy(() => import('../pages/doctor/AppointmentList'));
const ConsultationScreen = lazy(() => import('../pages/doctor/ConsultationScreen'));
const AddDiagnosis = lazy(() => import('../pages/doctor/AddDiagnosis'));
const GeneratePrescription = lazy(() => import('../pages/doctor/GeneratePrescription'));

const PharmacistDashboard = lazy(() => import('../pages/pharmacist/PharmacistDashboard'));
const PrescriptionOrders = lazy(() => import('../pages/pharmacist/PrescriptionOrders'));
const MedicineDetails = lazy(() => import('../pages/pharmacist/MedicineDetails'));

const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const UserManagement = lazy(() => import('../pages/admin/UserManagement'));
const Statistics = lazy(() => import('../pages/admin/Statistics'));
const Settings = lazy(() => import('../pages/admin/Settings'));

function Fallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto" />
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    </div>
  );
}

const router = createBrowserRouter([
  {
    element: (
      <AuthProvider>
        <Suspense fallback={<Fallback />}>
          <Outlet />
        </Suspense>
      </AuthProvider>
    ),
    children: [
      {
        element: <PublicLayout />,
        children: [
          { index: true, element: <Landing /> },
          { path: 'about', element: <About /> },
          { path: 'doctors', element: <Doctors /> },
          { path: 'achievements', element: <Achievements /> },
          { path: 'login', element: <Login /> },
          { path: 'register', element: <Register /> },
        ],
      },
      {
        path: 'patient',
        element: (
          <ProtectedRoute allowedRoles={['patient']}>
            <DashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <PatientDashboard /> },
          { path: 'book', element: <BookAppointment /> },
          { path: 'doctors', element: <DoctorList /> },
          { path: 'records', element: <MedicalRecords /> },
          { path: 'lab-reports', element: <LabReports /> },
          { path: 'prescriptions', element: <PrescriptionViewer /> },
          { path: 'consultation', element: <VideoConsultation /> },
          { path: 'cart', element: <PharmacyCart /> },
        ],
      },
      {
        path: 'doctor',
        element: (
          <ProtectedRoute allowedRoles={['doctor']}>
            <DashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <DoctorDashboard /> },
          { path: 'appointments', element: <AppointmentList /> },
          { path: 'consultation', element: <ConsultationScreen /> },
          { path: 'diagnosis', element: <AddDiagnosis /> },
          { path: 'prescription', element: <GeneratePrescription /> },
        ],
      },
      {
        path: 'pharmacist',
        element: (
          <ProtectedRoute allowedRoles={['pharmacist']}>
            <DashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <PharmacistDashboard /> },
          { path: 'orders', element: <PrescriptionOrders /> },
          { path: 'medicines', element: <MedicineDetails /> },
        ],
      },
      {
        path: 'admin',
        element: (
          <ProtectedRoute allowedRoles={['admin']}>
            <DashboardLayout />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <AdminDashboard /> },
          { path: 'users', element: <UserManagement /> },
          { path: 'statistics', element: <Statistics /> },
          { path: 'settings', element: <Settings /> },
        ],
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);

export default function Routes() {
  return <RouterProvider router={router} />;
}
