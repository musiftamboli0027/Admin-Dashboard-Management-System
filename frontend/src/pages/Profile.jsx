import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, Calendar } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth();

    if (!user) return null;

    return (
        <div className="animate-fade max-w-2xl">
            <header className="mb-8">
                <h1 className="text-3xl font-bold">My Profile</h1>
                <p className="text-slate-400 mt-1">Manage your account information</p>
            </header>

            <div className="glass p-8">
                <div className="flex items-center gap-6 mb-10 pb-10 border-b border-slate-800">
                    <div className="w-24 h-24 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-3xl font-bold uppercase shadow-lg shadow-indigo-500/20">
                        {user.name.charAt(0)}
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white">{user.name}</h2>
                        <span className="px-2.5 py-1 bg-indigo-500/10 text-indigo-400 rounded-lg text-xs font-bold uppercase tracking-wider">
                            {user.role}
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                            <User size={14} /> Full Name
                        </label>
                        <p className="text-lg font-medium text-slate-200">{user.name}</p>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                            <Mail size={14} /> Email Address
                        </label>
                        <p className="text-lg font-medium text-slate-200">{user.email}</p>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                            <Shield size={14} /> Account Role
                        </label>
                        <p className="text-lg font-medium text-slate-200">{user.role}</p>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                            <Calendar size={14} /> Member Since
                        </label>
                        <p className="text-lg font-medium text-slate-200">
                            {new Date(user.createdAt || Date.now()).toLocaleDateString()}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
