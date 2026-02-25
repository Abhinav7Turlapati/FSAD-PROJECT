import { MOCK_PRESCRIPTIONS } from '../data';

export const getPrescriptions = () => {
    const stored = localStorage.getItem("prescriptions");
    if (!stored) {
        localStorage.setItem("prescriptions", JSON.stringify(MOCK_PRESCRIPTIONS));
        return MOCK_PRESCRIPTIONS;
    }
    return JSON.parse(stored);
};

export const savePrescription = (prescription) => {
    const existing = getPrescriptions();

    prescription.id = prescription.id || `rx_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
    prescription.date = prescription.date || new Date().toLocaleDateString();

    existing.push(prescription);

    localStorage.setItem(
        "prescriptions",
        JSON.stringify(existing)
    );
};
