import React from "react";
import { useParams } from "react-router-dom";

function User() {
  const { userid } = useParams();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full transform transition-all hover:scale-105 duration-300">
        <div className="text-center mb-6">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-16 w-16 mx-auto text-indigo-600" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
            strokeWidth={2}
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
            />
          </svg>
          <h2 className="text-3xl font-bold text-gray-800 mt-4">User Profile</h2>
        </div>
        
        <div className="space-y-4">
          <div className="bg-indigo-50 rounded-lg p-4 flex items-center">
            <span className="bg-indigo-100 text-indigo-800 p-2 rounded-full mr-3">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5" 
                viewBox="0 0 20 20" 
                fill="currentColor"
              >
                <path 
                  fillRule="evenodd" 
                  d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12z" 
                  clipRule="evenodd" 
                />
              </svg>
            </span>
            <div>
              <p className="text-xs font-semibold text-indigo-600">USER ID</p>
              <p className="text-lg font-bold text-gray-700">{userid}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button 
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-full transition duration-300 transform hover:scale-105"
            onClick={() => alert(`User ID: ${userid}`)}
          >
            Show Alert
          </button>
        </div>
      </div>
    </div>
  );
}

export default User;