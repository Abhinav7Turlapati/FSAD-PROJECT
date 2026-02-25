import { useState } from 'react';
import Button from '../../components/ui/Button';

export default function Settings() {
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
      <form onSubmit={handleSubmit} className="max-w-xl space-y-6">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Platform settings (mock)</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Site name</label>
            <input type="text" defaultValue="MedConnect" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
          </div>
          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
              <span className="text-sm text-gray-700">Allow new patient registrations</span>
            </label>
          </div>
          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
              <span className="text-sm text-gray-700">Enable video consultations</span>
            </label>
          </div>
        </div>
        <Button type="submit">Save changes</Button>
        {saved && <p className="text-green-600 font-medium">Settings saved.</p>}
      </form>
    </div>
  );
}
