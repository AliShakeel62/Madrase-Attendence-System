import StatCard from '../component/StatCard';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const studentAttendanceData = [
    { day: 'Mon', attendance: 95 },
    { day: 'Tue', attendance: 96 },
    { day: 'Wed', attendance: 94 },
    { day: 'Thu', attendance: 97 },
    { day: 'Fri', attendance: 95 },
    { day: 'Sat', attendance: 98 },
    { day: 'Sun', attendance: 96 },
  ];

  const teacherAttendanceData = [
    { day: 'Mon', present: 22, absent: 2 },
    { day: 'Tue', present: 23, absent: 1 },
    { day: 'Wed', present: 21, absent: 3 },
    { day: 'Thu', present: 24, absent: 0 },
    { day: 'Fri', present: 22, absent: 2 },
    { day: 'Sat', present: 24, absent: 0 },
    { day: 'Sun', present: 23, absent: 1 },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
        <StatCard 
          title="Total Students" 
          value="342" 
          change="+12%" 
          changeText="from last month"
          icon="UserGroupIcon"
        />
        <StatCard 
          title="Total Teachers" 
          value="24" 
          change="+2" 
          changeText="new this month"
          icon="AcademicCapIcon"
        />
        <StatCard 
          title="Today's Attendance" 
          value="328" 
          change="95.9%" 
          changeText="attendance rate"
          icon="UserCheckIcon"
        />
        <StatCard 
          title="Absent Count" 
          value="14" 
          change="+4" 
          changeText="from yesterday"
          icon="UserMinusIcon"
        />
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Student Attendance Trend</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={studentAttendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis domain={[90, 100]} />
                <Tooltip formatter={(value) => [`${value}%`, 'Attendance']} />
                <Line 
                  type="monotone" 
                  dataKey="attendance" 
                  stroke="#006400" 
                  strokeWidth={2}
                  activeDot={{ r: 8 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Teacher Attendance Trend</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teacherAttendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="present" fill="#006400" name="Present" />
                <Bar dataKey="absent" fill="#DC2626" name="Absent" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;