import React from 'react';
import { Link } from 'react-router-dom';
import { Users, CalendarCheck, TrendingUp, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const { auth } = useAuth();

    return (
        <div className="h-full flex flex-col items-center justify-center py-10">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                    Welcome to <span className="text-blue-600">HRMS Lite</span>
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Streamline your workforce management with our intuitive employee and attendance tracking system.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 w-full max-w-4xl px-4">
                <Link
                    to="/employees"
                    className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 group relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-50 rounded-full opacity-50 group-hover:bg-blue-100 transition"></div>

                    <div className="flex flex-col items-start relative z-10">
                        <div className="bg-blue-100 p-3 rounded-xl mb-6 group-hover:bg-blue-600 transition duration-300">
                            <Users size={32} className="text-blue-600 group-hover:text-white transition duration-300" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition">Manage Employees</h2>
                        <p className="text-gray-500 mb-6">Add new hires, view staff details, and manage your team directory efficiently.</p>

                        <div className="flex items-center text-blue-600 font-medium group-hover:translate-x-1 transition">
                            View Directory →
                        </div>
                    </div>
                </Link>

                <Link
                    to="/attendance"
                    className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-green-100 transition-all duration-300 group relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-green-50 rounded-full opacity-50 group-hover:bg-green-100 transition"></div>

                    <div className="flex flex-col items-start relative z-10">
                        <div className="bg-green-100 p-3 rounded-xl mb-6 group-hover:bg-green-600 transition duration-300">
                            <CalendarCheck size={32} className="text-green-600 group-hover:text-white transition duration-300" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-green-600 transition">Track Attendance</h2>
                        <p className="text-gray-500 mb-6">Mark daily attendance, monitor presence, and review historical records.</p>

                        <div className="flex items-center text-green-600 font-medium group-hover:translate-x-1 transition">
                            Manage Attendance →
                        </div>
                    </div>
                </Link>
            </div>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full text-center">
                <div className="p-4">
                    <div className="flex justify-center mb-3">
                        <TrendingUp className="text-gray-400" />
                    </div>
                    <h3 className="font-semibold text-gray-800">Real-time Tracking</h3>
                    <p className="text-sm text-gray-500">Instant updates for all records</p>
                </div>
                <div className="p-4 border-l border-r border-gray-100">
                    <div className="flex justify-center mb-3">
                        <Users className="text-gray-400" />
                    </div>
                    <h3 className="font-semibold text-gray-800">Employee Profiles</h3>
                    <p className="text-sm text-gray-500">Centralized data management</p>
                </div>
                <div className="p-4">
                    <div className="flex justify-center mb-3">
                        <Clock className="text-gray-400" />
                    </div>
                    <h3 className="font-semibold text-gray-800">History Log</h3>
                    <p className="text-sm text-gray-500">Access past attendance data</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
