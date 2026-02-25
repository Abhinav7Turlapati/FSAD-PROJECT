import { useState } from 'react';
import { MOCK_MEDICINES } from '../../data';
import DataTable from '../../components/tables/DataTable';

export default function MedicineDetails() {
  const columns = [
    { key: 'name', label: 'Medicine', searchable: true },
    { key: 'category', label: 'Category', searchable: true },
    { key: 'stock', label: 'Stock' },
    { key: 'price', label: 'Price', render: (v) => `$${v}` },
    { key: 'expiry', label: 'Expiry' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Medicine Details</h1>
      <DataTable columns={columns} data={MOCK_MEDICINES} searchPlaceholder="Search medicines..." emptyMessage="No medicines found." />
    </div>
  );
}
