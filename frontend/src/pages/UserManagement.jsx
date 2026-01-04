import { useState, useEffect } from 'react';
import api from '../services/api';
import { Search, Download, Trash2, UserCog, CheckCircle, XCircle } from 'lucide-react';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await api.get(`/admin/users?search=${search}&page=${page}&limit=10`);
            setUsers(res.data.data);
            setTotal(res.data.total);
        } catch (err) {
            console.error('Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchUsers();
        }, 500); // Debounce search
        return () => clearTimeout(timer);
    }, [search, page]);

    const handleToggleStatus = async (id, currentStatus) => {
        try {
            await api.put(`/admin/users/${id}`, { isActive: !currentStatus });
            fetchUsers();
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to soft-delete this user?')) {
            try {
                await api.delete(`/admin/users/${id}`);
                fetchUsers();
            } catch (err) {
                alert('Failed to delete user');
            }
        }
    };

    const handleExport = () => {
        window.open('http://localhost:5000/api/admin/export', '_blank');
    };

    return (
        <div className="animate-fade">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold">User Management</h1>
                    <p className="text-slate-400 mt-1">Manage platform users and permissions</p>
                </div>
                <button
                    onClick={handleExport}
                    className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition-all"
                >
                    <Download size={18} />
                    Export CSV
                </button>
            </header>

            <div className="glass overflow-hidden">
                <div className="p-4 border-b border-slate-800 flex items-center gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input
                            type="text"
                            className="w-full bg-slate-900/50 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                            placeholder="Search users by name or email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-900/50 text-slate-400 text-sm uppercase">
                            <th className="px-6 py-4 font-semibold">User</th>
                            <th className="px-6 py-4 font-semibold">Role</th>
                            <th className="px-6 py-4 font-semibold">Status</th>
                            <th className="px-6 py-4 font-semibold">Joined</th>
                            <th className="px-6 py-4 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {users.map((user) => (
                            <tr key={user._id} className="hover:bg-slate-800/30 transition-all">
                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <span className="font-medium text-white">{user.name}</span>
                                        <span className="text-xs text-slate-500">{user.email}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-md text-xs font-bold ${user.role === 'Admin' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-slate-700 text-slate-300'
                                        }`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <button onClick={() => handleToggleStatus(user._id, user.isActive)}>
                                        {user.isActive ? (
                                            <span className="flex items-center gap-1.5 text-green-500 text-sm">
                                                <CheckCircle size={14} /> Active
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-1.5 text-slate-500 text-sm">
                                                <XCircle size={14} /> Inactive
                                            </span>
                                        )}
                                    </button>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-400">
                                    {new Date(user.createdAt).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-3">
                                        <button className="text-slate-400 hover:text-white transition-all">
                                            <UserCog size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(user._id)}
                                            className="text-slate-400 hover:text-red-500 transition-all"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Pagination */}
                <div className="p-4 border-t border-slate-800 flex items-center justify-between">
                    <p className="text-sm text-slate-400">Showing {users.length} of {total} users</p>
                    <div className="flex gap-2">
                        <button
                            disabled={page === 1}
                            onClick={() => setPage(p => p - 1)}
                            className="px-3 py-1 bg-slate-800 rounded-md disabled:opacity-30 hover:bg-slate-700 transition-all"
                        >
                            Previous
                        </button>
                        <button
                            disabled={users.length < 10}
                            onClick={() => setPage(p => p + 1)}
                            className="px-3 py-1 bg-slate-800 rounded-md disabled:opacity-30 hover:bg-slate-700 transition-all"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserManagement;
