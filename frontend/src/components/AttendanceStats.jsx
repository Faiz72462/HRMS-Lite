import React from 'react';
import { CheckCircle, Clock, AlertCircle, XCircle, Users } from 'lucide-react';

const StatCard = ({ title, value, subtext, icon: Icon, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start justify-between">
        <div>
            <div className="flex items-center gap-2 mb-2">
                <Icon size={18} className={color} />
                <span className="text-gray-600 font-medium">{title}</span>
            </div>
            <div className="text-2xl font-bold text-gray-800 mb-1">{value}</div>
            <div className="text-sm text-gray-500">{subtext}</div>
        </div>
    </div>
);

const AttendanceStats = ({ stats }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
                title="Present Today"
                value={stats.present}
                subtext="Employees marked present"
                icon={CheckCircle}
                color="text-green-500"
            />
            <StatCard
                title="Absent"
                value={stats.absent}
                subtext="Employees marked absent"
                icon={XCircle}
                color="text-red-500"
            />
            <StatCard
                title="Total Employees"
                value={stats.total || 0}
                subtext="Registered employees"
                icon={Users}
                color="text-blue-500"
            />
        </div>
    );
};

export default AttendanceStats;
