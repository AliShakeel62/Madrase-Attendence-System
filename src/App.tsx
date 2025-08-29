// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default Appimport { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Preloader from './component/Preloader';
import Sidebar from './component/Sidebar';
import TopBar from './component/TopBar';
import Dashboard from './pages/Dashboard';
import AddStudent from './pages/AddStudent';
import StudentList from './pages/StudentList';
import StudentAttendance from './pages/StudentAttendance';
import StudentAttendanceInfo from './component/StudentAttendanceInfo';
import AddTeacher from './pages/AddTeacher';
import TeacherList from './pages/TeacherList';
import TeacherAttendance from './pages/TeacherAttendance';
import AttendanceRecords from './pages/AttendanceRecords';
import Settings from './pages/Settings';
import { useState, useEffect } from 'react';

function App() {
  const [loading, setLoading] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'add-student':
        return <AddStudent />;
      case 'student-list':
        return <StudentList />;
      case 'student-attendance':
        return <StudentAttendance />;
      case 'add-teacher':
        return <AddTeacher />;
      case 'teacher-list':
        return <TeacherList />;
      case 'teacher-attendance':
        return <TeacherAttendance />;
      case 'attendance-records':
        return <AttendanceRecords />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  if (loading) {
    return <Preloader />;
  }

  return (
    <Router>
      <div className="flex h-screen bg-gray-50 font-sans">
        <Sidebar 
          collapsed={sidebarCollapsed} 
          toggleSidebar={toggleSidebar} 
          setCurrentPage={setCurrentPage} 
          currentPage={currentPage} 
        />
        <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
          <TopBar />
          <main className="flex-1 overflow-y-auto p-4 md:p-6">
            <Routes>
              <Route path="/" element={renderPage()} />
              <Route path="/student-attendance/:studentId" element={<StudentAttendanceInfo />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;