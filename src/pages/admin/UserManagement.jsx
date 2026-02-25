import { useMemo } from 'react';
import DataTable from '../../components/tables/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import { getStoredUsers } from '../../lib/auth';
import { ADMIN_CREDENTIALS } from '../../lib/auth';

export default function UserManagement() {
  const usersList = useMemo(() => {
    const stored = getStoredUsers();
    const adminRow = {
      id: 'admin',
      name: ADMIN_CREDENTIALS.name,
      email: ADMIN_CREDENTIALS.email,
      role: 'admin',
      status: 'active',
    };
    const registered = stored.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      status: 'active',
    }));
    return [adminRow, ...registered];
  }, []);

  const columns = [
    { key: 'name', label: 'Name', searchable: true },
    { key: 'email', label: 'Email', searchable: true },
    { key: 'role', label: 'Role', render: (v) => <span className="capitalize">{v}</span> },
    { key: 'status', label: 'Status', render: (v) => <StatusBadge status={v} /> },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
      <DataTable columns={columns} data={usersList} searchPlaceholder="Search users..." emptyMessage="No users found." />
    </div>
  );
}
