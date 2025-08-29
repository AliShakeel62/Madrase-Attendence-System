import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import img_01 from "../assets/images/img_01.png"

interface SidebarProps {
  collapsed: boolean;
  toggleSidebar: () => void;
  setCurrentPage: (page: string) => void;
  currentPage: string;
}

const Sidebar = ({ collapsed, toggleSidebar, setCurrentPage, currentPage }: SidebarProps) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null); // <-- NEW STATE

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'ChartBarIcon' },
    { 
      id: 'students', 
      label: 'Students', 
      icon: 'UserGroupIcon',
      subItems: [
        { id: 'add-student', label: 'Add Student' },
        { id: 'student-list', label: 'Student List' },
        { id: 'student-attendance', label: 'Attendance' },
      ]
    },
    { 
      id: 'teachers', 
      label: 'Teachers', 
      icon: 'AcademicCapIcon',
      subItems: [
        { id: 'add-teacher', label: 'Add Teacher' },
        { id: 'teacher-list', label: 'Teacher List' },
        { id: 'teacher-attendance', label: 'Attendance' },
      ]
    },
    { id: 'attendance-records', label: 'Attendance Records', icon: 'CalendarIcon' },
    { id: 'settings', label: 'Settings', icon: 'CogIcon' },
  ];

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'ChartBarIcon':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        );
      case 'UserGroupIcon':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        );
      case 'AcademicCapIcon':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M12 14l9-5-9-5-9 5 9 5z" />
            <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
          </svg>
        );
      case 'CalendarIcon':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        );
      case 'CogIcon':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`bg-[#006400] text-white h-full fixed left-0 top-0 z-10 flex flex-col transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
      <div className="p-4 border-b border-green-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
            <img src={img_01} alt="" />
          </div>
          {!collapsed && (
            <div>
              <h1 className="arabic-text text-xl font-bold">مدرسہ رضویہ</h1>
              <p className="text-xs text-green-200">Management System</p>
            </div>
          )}
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        {menuItems.map((item) => (
          <div key={item.id}>
            <button
              onClick={() => {
                if (item.subItems) {
                  setOpenMenu(openMenu === item.id ? null : item.id); // <-- toggle
                } else {
                  setCurrentPage(item.id);
                }
              }}
              className={`flex items-center w-full px-4 py-3 text-white transition-all duration-200 ${
                currentPage === item.id ? 'bg-[#008000]' : 'hover:bg-[#008000]'
              }`}
            >
              <div className="flex-shrink-0">{renderIcon(item.icon)}</div>
              {!collapsed && (
                <>
                  <span className="ml-3">{item.label}</span>
                  {item.subItems && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className={`h-4 w-4 ml-auto transform transition-transform duration-200 ${
                        openMenu === item.id ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </>
              )}
            </button>

            {/* Sub Menu */}
            {item.subItems && !collapsed && openMenu === item.id && (
              <div className="pl-10 mt-1 space-y-1">
                {item.subItems.map((subItem) => (
                  <button
                    key={subItem.id}
                    onClick={() => setCurrentPage(subItem.id)}
                    className={`flex items-center w-full px-4 py-2 text-sm text-white transition-all duration-200 ${
                      currentPage === subItem.id ? 'bg-[#008000]' : 'hover:bg-[#008000]'
                    }`}
                  >
                    {subItem.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t border-green-700">
        <button onClick={toggleSidebar} className="flex items-center text-white w-full">
          {collapsed ? (
            <ChevronRightIcon className="h-5 w-5" />
          ) : (
            <>
              <ChevronLeftIcon className="h-5 w-5 mr-3" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
