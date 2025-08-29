import { useState } from 'react';

const StudentAttendance = () => {
  const [selectedClass, setSelectedClass] = useState('');
  const [date, setDate] = useState('2023-05-15');
  
  const students = [
    {
      id: 'STU001',
      name: 'Ahmed Hassan',
      fatherName: 'Hassan Ali',
      attendance: 'present',
    },
    {
      id: 'STU025',
      name: 'Bilal Ahmed',
      fatherName: 'Ahmed Khan',
      attendance: 'absent',
    },
    {
      id: 'STU042',
      name: 'Fahad Khan',
      fatherName: 'Khan Muhammad',
      attendance: 'present',
    },
  ];

  const handleAttendanceChange = (id: string, status: 'present' | 'absent') => {
    console.log(`Student ${id} marked as ${status}`);
    // Update attendance logic here
  };

  const handleSubmit = () => {
    console.log('Attendance submitted');
    // Submit attendance logic here
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Student Attendance</h1>
      
      <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Class</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-green focus:border-transparent"
            >
              <option value="">All Classes</option>
              <option value="1">Class 1</option>
              <option value="2">Class 2</option>
              <option value="3">Class 3</option>
              <option value="4">Class 4</option>
              <option value="5">Class 5</option>
              <option value="6">Class 6</option>
              <option value="7">Class 7</option>
              <option value="8">Class 8</option>
              <option value="9">Class 9</option>
              <option value="10">Class 10</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-green focus:border-transparent"
            />
          </div>
          
          <div className="flex items-end">
            <button className="w-full px-4 py-2 bg-primary-green text-white rounded-md hover:bg-secondary-green transition-colors">
              Load Students
            </button>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h2 className="text-lg font-semibold text-gray-800">Class 5 Students</h2>
          <div>
            <button 
              onClick={handleSubmit}
              className="px-4 py-2 bg-primary-green text-white rounded-md hover:bg-secondary-green transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Submit Attendance
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Father's Name</th>
                <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Present</th>
                <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Absent</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-light-green transition-colors">
                  <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.id}</td>
                  <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <img className="h-10 w-10 rounded-full" src={`https://picsum.photos/seed/${student.id}/40/40.jpg`} alt="" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{student.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.fatherName}</td>
                  <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <input
                      type="radio"
                      name={`attendance_${student.id}`}
                      checked={student.attendance === 'present'}
                      onChange={() => handleAttendanceChange(student.id, 'present')}
                      className="h-4 w-4 text-primary-green focus:ring-primary-green"
                    />
                  </td>
                  <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <input
                      type="radio"
                      name={`attendance_${student.id}`}
                      checked={student.attendance === 'absent'}
                      onChange={() => handleAttendanceChange(student.id, 'absent')}
                      className="h-4 w-4 text-primary-green focus:ring-primary-green"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentAttendance;