import React from 'react';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';
import { CheckCircle, XCircle, Clock, AlertCircle, Minus } from 'lucide-react';

const AttendanceGrid = ({ currentWeekStart, employees, attendanceMap, onCellClick }) => {
    const weekDays = Array.from({ length: 7 }, (_, i) => addDays(currentWeekStart, i));

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Present': return <CheckCircle size={16} className="text-green-600" />;
            case 'Absent': return <XCircle size={16} className="text-red-600" />;
            default: return null;
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Present': return 'bg-green-100 text-green-700 border-green-200';
            case 'Absent': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'hover:bg-gray-50';
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr>
                            <th rowSpan="2" className="py-4 px-6 border-b border-r border-gray-100 bg-gray-50 min-w-[200px] sticky left-0 z-10 text-left align-bottom pb-4">Employee</th>
                            <th colSpan="7" className="py-2 px-4 border-b border-gray-100 bg-gray-50 text-center text-gray-700 font-bold">
                                {format(currentWeekStart, 'MMMM yyyy')}
                            </th>
                        </tr>
                        <tr>
                            {weekDays.map((day) => (
                                <th key={day.toString()} className="py-2 px-4 border-b border-gray-100 bg-gray-50 text-center min-w-[120px]">
                                    <div className="text-xs font-semibold text-gray-500 uppercase">{format(day, 'EEEE')}</div>
                                    <div className="text-sm font-bold text-gray-800">{format(day, 'd')}</div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map((employee) => (
                            <tr key={employee.employee_id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50">
                                <td className="py-4 px-6 border-r border-gray-100 bg-white sticky left-0 z-10">
                                    <div className="font-medium text-gray-900">{employee.full_name}</div>
                                    <div className="text-xs text-gray-500">{employee.position || employee.department}</div>
                                </td>
                                {weekDays.map((day) => {
                                    const dateKey = `${employee.id}-${format(day, 'yyyy-MM-dd')}`;
                                    const record = attendanceMap[dateKey];

                                    return (
                                        <td
                                            key={day.toString()}
                                            className="p-2 border-r border-gray-50 last:border-r-0 align-top h-24"
                                            onClick={() => onCellClick(employee, day)}
                                        >
                                            <div
                                                className={`h-full w-full rounded-lg p-2 flex flex-col justify-center items-center gap-1 cursor-pointer transition-colors border border-transparent ${getStatusStyle(record?.status)}`}
                                            >
                                                {record ? (
                                                    <>
                                                        <div className="flex items-center gap-1.5">
                                                            {getStatusIcon(record.status)}
                                                            <span className="text-xs font-semibold">{record.status}</span>
                                                        </div>
                                                    </>
                                                ) : (
                                                    <div className="text-gray-300">
                                                        <Minus size={16} />
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                        {employees.length === 0 && (
                            <tr>
                                <td colSpan="8" className="py-8 text-center text-gray-500">
                                    No employees found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AttendanceGrid;
