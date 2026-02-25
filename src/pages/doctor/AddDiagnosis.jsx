import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';

export default function AddDiagnosis() {
  const navigate = useNavigate();
  const [diagnosis, setDiagnosis] = useState('');
  const [notes, setNotes] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => navigate('/doctor'), 1500);
  };

  if (saved) {
    return (
      <div className="max-w-md mx-auto bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <p className="text-lg font-semibold text-green-800">Diagnosis saved successfully.</p>
        <p className="text-green-700 mt-1">Redirecting...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Add Diagnosis</h1>
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Diagnosis / Condition</label>
          <input type="text" value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} placeholder="e.g. Upper respiratory infection" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Clinical notes</label>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={4} placeholder="Additional notes..." className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
        </div>
        <div className="flex gap-3">
          <Button type="submit">Save Diagnosis</Button>
          <Button type="button" variant="ghost" onClick={() => navigate('/doctor')}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}
