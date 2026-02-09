import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Trash2, UserPlus, AlertCircle, Search, Edit2, X } from 'lucide-react';

const Employees = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [errors, setErrors] = useState({});
    const [searchTerm, setSearchTerm] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        employee_id: '',
        full_name: '',
        email: '',
        department: '',
    });

    useEffect(() => {
        fetchEmployees();
        fetchNextId();
    }, []);

    const fetchNextId = async () => {
        if (editingId) return; // Don't overwrite if editing
        try {
            const response = await api.get('employees/next_id/');
            setFormData(prev => ({ ...prev, employee_id: response.data.next_id }));
        } catch (err) {
            console.error('Failed to fetch next ID');
        }
    };

    const fetchEmployees = async () => {
        try {
            const response = await api.get('employees/');
            setEmployees(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch employees');
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleEdit = (employee) => {
        setEditingId(employee.employee_id);
        setFormData({
            employee_id: employee.employee_id,
            full_name: employee.full_name,
            email: employee.email,
            department: employee.department
        });
        setErrors({});
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setFormData({
            employee_id: '',
            full_name: '',
            email: '',
            department: ''
        });
        setErrors({});
        fetchNextId();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await api.put(`employees/${editingId}/`, formData);
            } else {
                await api.post('employees/', formData);
            }

            setFormData({ full_name: '', email: '', department: '' });
            setEditingId(null);
            fetchEmployees();
            fetchNextId(); // Refresh ID for next entry
            setErrors({});
            setError(null);
        } catch (err) {
            if (err.response && err.response.status === 400) {
                setErrors(err.response.data);
            } else {
                setError(editingId ? 'Failed to update employee' : 'Failed to add employee');
            }
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            try {
                await api.delete(`employees/${id}/`);
                fetchEmployees();
            } catch (err) {
                setError('Failed to delete employee');
            }
        }
    };

    const filteredEmployees = employees.filter(emp =>
        emp.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.employee_id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="text-center mt-10 text-gray-600">Loading...</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <h2 className="text-2xl font-bold text-gray-800">Employee Management</h2>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search employees..."
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center gap-2 border border-red-200">
                    <AlertCircle size={20} /> {error}
                </div>
            )}

            {/* Add/Edit Employee Form */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold mb-4 text-gray-700 flex items-center gap-2">
                    {editingId ? (
                        <><Edit2 size={20} className="text-blue-500" /> Edit Employee</>
                    ) : (
                        <><UserPlus size={20} className="text-blue-500" /> Add New Employee</>
                    )}
                </h3>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="flex flex-col gap-1">
                        <input
                            type="text"
                            name="employee_id"
                            placeholder="Employee ID"
                            value={formData.employee_id}
                            onChange={handleChange}
                            required
                            readOnly
                            className={`p-2.5 rounded-lg border ${errors.employee_id ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 outline-none transition bg-gray-50`}
                        />
                        {errors.employee_id && <span className="text-xs text-red-500">{errors.employee_id}</span>}
                    </div>

                    <div className="flex flex-col gap-1">
                        <input
                            type="text"
                            name="full_name"
                            placeholder="Full Name"
                            value={formData.full_name}
                            onChange={handleChange}
                            required
                            className={`p-2.5 rounded-lg border ${errors.full_name ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 outline-none transition`}
                        />
                        {errors.full_name && <span className="text-xs text-red-500">{errors.full_name}</span>}
                    </div>
                    <div className="flex flex-col gap-1">
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className={`p-2.5 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 outline-none transition`}
                        />
                        {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
                    </div>
                    <div className="flex flex-col gap-1">
                        <input
                            type="text"
                            name="department"
                            placeholder="Department"
                            value={formData.department}
                            onChange={handleChange}
                            required
                            className={`p-2.5 rounded-lg border ${errors.department ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 outline-none transition`}
                        />
                        {errors.department && <span className="text-xs text-red-500">{errors.department}</span>}
                    </div>

                    <div className="md:col-span-2 lg:col-span-4 flex gap-2">
                        <button
                            type="submit"
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition duration-200 shadow-sm"
                        >
                            {editingId ? 'Update Employee' : 'Add Employee'}
                        </button>
                        {editingId && (
                            <button
                                type="button"
                                onClick={handleCancelEdit}
                                className="px-4 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition flex items-center gap-2"
                            >
                                <X size={20} /> Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Employee List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold tracking-wider">
                                <th className="py-4 px-6 border-b border-gray-100">ID</th>
                                <th className="py-4 px-6 border-b border-gray-100">Name</th>
                                <th className="py-4 px-6 border-b border-gray-100">Email</th>
                                <th className="py-4 px-6 border-b border-gray-100">Department</th>
                                <th className="py-4 px-6 border-b border-gray-100 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700 text-sm">
                            {filteredEmployees.length > 0 ? (
                                filteredEmployees.map((employee) => (
                                    <tr key={employee.employee_id} className="hover:bg-gray-50 transition border-b border-gray-100 last:border-0">
                                        <td className="py-4 px-6 font-medium text-gray-900">{employee.employee_id}</td>
                                        <td className="py-4 px-6">{employee.full_name}</td>
                                        <td className="py-4 px-6">{employee.email}</td>
                                        <td className="py-4 px-6">
                                            <span className="px-2 py-1 bg-gray-100 rounded text-xs font-medium text-gray-600">
                                                {employee.department}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-center flex justify-center gap-2">
                                            <button
                                                onClick={() => handleEdit(employee)}
                                                className="text-blue-500 hover:text-blue-700 transition p-1 hover:bg-blue-50 rounded"
                                                title="Edit Employee"
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(employee.employee_id)}
                                                className="text-red-400 hover:text-red-600 transition p-1 hover:bg-red-50 rounded"
                                                title="Delete Employee"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="py-8 text-center text-gray-500">
                                        No employees found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Employees;
