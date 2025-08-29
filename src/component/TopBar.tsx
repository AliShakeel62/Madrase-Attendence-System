import { BellIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';

const TopBar = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="bg-white shadow-sm py-3 px-4 md:px-6 flex justify-between items-center">
      <div className="relative w-full md:w-64">
        <input
          type="text"
          placeholder="Search students, teachers..."
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green focus:border-transparent"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
      </div>
      
      <div className="flex items-center space-x-4">
        <button className="relative text-gray-600 hover:text-primary-green">
          <BellIcon className="h-6 w-6" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
        </button>
        
        <div className="relative group">
          <button className="flex items-center space-x-2 focus:outline-none">
            <img 
              src="https://picsum.photos/seed/admin123/40/40.jpg" 
              alt="Admin" 
              className="h-8 w-8 rounded-full"
            />
            <span className="font-medium hidden md:inline">Admin</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 hidden group-hover:block z-20">
            <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-light-green">Profile</a>
            <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-light-green">Settings</a>
            <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-light-green">Logout</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;