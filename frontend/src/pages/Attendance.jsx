import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { format, startOfWeek, endOfWeek, addDays, subDays } from 'date-fns';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import AttendanceStats from '../components/AttendanceStats';
import AttendanceGrid from '../components/AttendanceGrid';

const Attendance = () => {
    const [employees, setEmployees] = useState([]);
    const [attendanceMap, setAttendanceMap] = useState({});
    const [stats, setStats] = useState({ present: 0, absent: 0 });
    const [currentWeekStart, setCurrentWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [selectedCell, setSelectedCell] = useState(null);
    const [formData, setFormData] = useState({ status: 'Present' });

    useEffect(() => {
        fetchEmployees();
    }, []);

    useEffect(() => {
        fetchWeeklyAttendance();
    }, [currentWeekStart, employees]); // Re-fetch if week or employees change

    const fetchEmployees = async () => {
        try {
            const response = await api.get('employees/');
            setEmployees(response.data);
        } catch (err) {
            console.error('Failed to fetch employees');
        }
    };

    const fetchWeeklyAttendance = async () => {
        if (employees.length === 0) return;

        const start = format(currentWeekStart, 'yyyy-MM-dd');
        const end = format(endOfWeek(currentWeekStart, { weekStartsOn: 1 }), 'yyyy-MM-dd');

        try {
            setLoading(true);
            const response = await api.get(`attendance/?start_date=${start}&end_date=${end}`);

            // Transform data for grid
            const map = {};
            let present = 0, absent = 0;

            response.data.forEach(record => {
                const key = `${record.employee}-${record.date}`; // Make sure backend sends 'employee' ID
                map[key] = record;

                if (record.status === 'Present') present++;
                else if (record.status === 'Absent') absent++;
            });

            setAttendanceMap(map);
            setStats({ present, absent, total: employees.length });
            setLoading(false);
        } catch (err) {
            console.error('Failed to fetch attendance', err);
            setLoading(false);
        }
    };

    const handleCellClick = (employee, date) => {
        // Prevent marking future dates
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (date > today) {
            alert("Cannot mark attendance for future dates.");
            return;
        }

        const dateStr = format(date, 'yyyy-MM-dd');
        const existingRecord = attendanceMap[`${employee.id}-${dateStr}`]; // Using 'id' from employee object

        setSelectedCell({ employee, date: dateStr });
        setFormData({
            status: existingRecord?.status || 'Present'
        });
        setShowModal(true);
    };

    const handleSaveAttendance = async (e) => {
        e.preventDefault();
        try {
            const key = `${selectedCell.employee.id}-${selectedCell.date}`;
            const existingRecord = attendanceMap[key];

            const payload = {
                employee: selectedCell.employee.id,
                date: selectedCell.date,
                ...formData
            };

            if (existingRecord?.id) {
                await api.put(`attendance/${existingRecord.id}/`, payload);
            } else {
                await api.post('attendance/', payload);
            }

            setShowModal(false);
            fetchWeeklyAttendance();
        } catch (err) {
            console.error(err);
            const errorMessage = err.response?.data?.non_field_errors?.[0] ||
                err.response?.data?.detail ||
                'Failed to save attendance.';
            alert(errorMessage);
        }
    };

    const nextWeek = () => setCurrentWeekStart(addDays(currentWeekStart, 7));
    const prevWeek = () => setCurrentWeekStart(subDays(currentWeekStart, 7));

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <h2 className="text-2xl font-bold text-gray-800">Employee Attendance</h2>
                <div className="flex items-center gap-4 bg-white p-2 rounded-lg border border-gray-100 shadow-sm">
                    <button onClick={prevWeek} className="p-1.5 hover:bg-gray-100 rounded-md transition"><ChevronLeft size={20} /></button>
                    <div className="flex items-center gap-2 font-medium px-2">
                        <Calendar size={18} className="text-gray-500" />
                        {format(currentWeekStart, 'MMM d')} - {format(endOfWeek(currentWeekStart, { weekStartsOn: 1 }), 'MMM d, yyyy')}
                    </div>
                    <button onClick={nextWeek} className="p-1.5 hover:bg-gray-100 rounded-md transition"><ChevronRight size={20} /></button>
                </div>
            </div>

            <AttendanceStats stats={stats} />

            <AttendanceGrid
                currentWeekStart={currentWeekStart}
                employees={employees}
                attendanceMap={attendanceMap}
                onCellClick={handleCellClick}
            />

            {/* Modal for Marking Attendance */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 m-4">
                        <h3 className="text-lg font-bold mb-4">Mark Attendance</h3>
                        <p className="text-sm text-gray-500 mb-4">
                            {selectedCell?.employee.full_name} - {selectedCell?.date}
                        </p>
                        <form onSubmit={handleSaveAttendance} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Status</label>
                                <select
                                    value={formData.status}
                                    onChange={e => setFormData({ ...formData, status: e.target.value })}
                                    className="w-full p-2 border rounded-lg"
                                >
                                    <option value="Present">Present</option>
                                    <option value="Absent">Absent</option>
                                </select>
                            </div>

                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Attendance;
