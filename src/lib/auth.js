// Frontend-only authentication (NO BACKEND)
// Users + session stored in localStorage

import { PREDEFINED_DOCTORS } from '../data/doctors';

/* =========================
   STORAGE KEYS
========================= */
export const STORAGE_KEYS = {
  SESSION: 'medconnect_session',
  USERS: 'medconnect_users',
};

/* =========================
   ADMIN (HARDCODED)
========================= */
export const ADMIN_CREDENTIALS = {
  email: '2400032990@kluniversity.in',
  password: 'Abhi@5995',
  role: 'admin',
  name: 'Admin',
};

/* =========================
   PHARMACIST (HARDCODED)
========================= */
export const PHARMACIST_CREDENTIALS = {
  email: 'abhiturlapati09@gmail.com',
  password: 'pharma123',
  role: 'pharmacist',
  name: 'Pharmacist',
};

/* =========================
   LOCAL STORAGE USERS
========================= */
export function getStoredUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USERS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

/* =========================
   SESSION MANAGEMENT
========================= */
export function getSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(user) {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  }
}

/* =========================
   ADMIN VALIDATION
========================= */
export function validateAdmin(email, password) {
  return (
    email?.trim()?.toLowerCase() ===
    ADMIN_CREDENTIALS.email.toLowerCase() &&
    password === ADMIN_CREDENTIALS.password
  );
}

/* =========================
   PHARMACIST VALIDATION
========================= */
export function validatePharmacist(email, password) {
  return (
    email?.trim()?.toLowerCase() ===
    PHARMACIST_CREDENTIALS.email.toLowerCase() &&
    password === PHARMACIST_CREDENTIALS.password
  );
}

/* =========================
   REGISTERED USERS LOGIN
   (Patients / manually registered users)
========================= */
export function findUserByCredentials(email, password) {
  const users = getStoredUsers();
  const normalizedEmail = email?.trim()?.toLowerCase();

  return users.find(
    (u) =>
      u.email?.toLowerCase() === normalizedEmail &&
      u.password === password
  );
}

export function isEmailRegistered(email) {
  const users = getStoredUsers();
  const normalizedEmail = email?.trim()?.toLowerCase();

  return users.some(
    (u) => u.email?.toLowerCase() === normalizedEmail
  );
}

/* =========================
   PREDEFINED DOCTORS LOGIN
========================= */
export function findDoctorByCredentials(email, password) {
  const normalizedEmail = email?.trim()?.toLowerCase();

  return PREDEFINED_DOCTORS.find(
    (doc) =>
      doc.email?.toLowerCase() === normalizedEmail &&
      doc.password === password
  );
}

/* =========================
   MAIN AUTH FUNCTION
   (ONE FUNCTION FOR LOGIN)
========================= */
export function authenticateUser(email, password) {
  // ADMIN
  if (validateAdmin(email, password)) {
    return ADMIN_CREDENTIALS;
  }

  // PHARMACIST
  if (validatePharmacist(email, password)) {
    return PHARMACIST_CREDENTIALS;
  }

  // DOCTOR
  const doctor = findDoctorByCredentials(email, password);
  if (doctor) return doctor;

  // REGISTERED USER (PATIENT)
  const user = findUserByCredentials(email, password);
  if (user) return user;

  return null;
}