import { useState } from 'react';

const TeacherAttendance = () => {
  const [date, setDate] = useState('2023-05-15');
  
  const teachers = [
    {
      id: 'TCH001',
      name: 'Muhammad Ali',
      subject: 'Islamic Studies',
      attendance: 'present',
    },
    {
      id: 'TCH002',
      name: 'Ahmed Raza',
      subject: 'Arabic Language',
      attendance: 'present',
    },
    {
      id: 'TCH003',
      name: 'Faisal Ahmed',
      subject: 'Quranic Studies',
      attendance: 'absent',
    },
  ];

  const handleAttendanceChange = (id: string, status: 'present' | 'absent') => {
    console.log(`Teacher ${id} marked as ${status}`);
    // Update attendance logic here
  };

  const handleSubmit = () => {
    console.log('Attendance submitted');
    // Submit attendance logic here
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Teacher Attendance</h1>
      
      <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              Load Teachers
            </button>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h2 className="text-lg font-semibold text-gray-800">All Teachers</h2>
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
                <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Present</th>
                <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Absent</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {teachers.map((teacher) => (
                <tr key={teacher.id} className="hover:bg-light-green transition-colors">
                  <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500">{teacher.id}</td>
                  <td className="px-4 md:px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <img className="h-10 w-10 rounded-full" src={`https://picsum.photos/seed/${teacher.id}/40/40.jpg`} alt="" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{teacher.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500">{teacher.subject}</td>
                  <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <input
                      type="radio"
                      name={`attendance_${teacher.id}`}
                      checked={teacher.attendance === 'present'}
                      onChange={() => handleAttendanceChange(teacher.id, 'present')}
                      className="h-4 w-4 text-primary-green focus:ring-primary-green"
                    />
                  </td>
                  <td className="px-4 md:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <input
                      type="radio"
                      name={`attendance_${teacher.id}`}
                      checked={teacher.attendance === 'absent'}
                      onChange={() => handleAttendanceChange(teacher.id, 'absent')}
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

export default TeacherAttendance;