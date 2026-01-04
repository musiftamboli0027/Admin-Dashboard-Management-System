import { useState, useEffect } from 'react';
import { Users, UserPlus, UserCheck, TrendingUp } from 'lucide-react';
import api from '../services/api';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/admin/stats');
                setStats(res.data.data);
            } catch (err) {
                console.error('Failed to fetch stats');
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <div className="text-white">Loading stats...</div>;
    if (!stats) return <div className="text-white">Error loading dashboard data.</div>;

    const chartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
            {
                label: 'Monthly Registrations',
                data: new Array(12).fill(0).map((_, i) => {
                    const found = stats.monthlyStats?.find(s => s._id === i + 1);
                    return found ? found.count : 0;
                }),
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                fill: true,
                tension: 0.4,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
        },
        scales: {
            y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } },
            x: { grid: { display: false }, ticks: { color: '#94a3b8' } },
        },
    };

    const kpis = [
        { label: 'Total Users', value: stats.totalUsers || 0, icon: Users, color: 'text-blue-500' },
        { label: 'Active Users', value: stats.activeUsers || 0, icon: UserCheck, color: 'text-green-500' },
        { label: 'New Today', value: stats.newUsersToday || 0, icon: UserPlus, color: 'text-purple-500' },
    ];

    return (
        <div className="animate-fade">
            <header className="mb-8">
                <h1 className="text-3xl font-bold">Analytics Overview</h1>
                <p className="text-slate-400 mt-1">Real-time stats from your application</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {kpis.map((kpi) => (
                    <div key={kpi.label} className="glass p-6 flex items-center gap-4">
                        <div className={`p-4 rounded-xl bg-slate-800/50 ${kpi.color}`}>
                            <kpi.icon size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-400 font-medium">{kpi.label}</p>
                            <h3 className="text-2xl font-bold">{kpi.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="glass p-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <TrendingUp className="text-indigo-500" size={20} />
                        User Growth
                    </h2>
                </div>
                <div className="h-[350px]">
                    <Line data={chartData} options={chartOptions} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
