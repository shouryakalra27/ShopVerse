import React from 'react';

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900"></div>
      
      {/* Floating circles */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-blue-200 dark:bg-blue-800 rounded-full opacity-60 animate-pulse"></div>
      <div className="absolute top-32 right-20 w-16 h-16 bg-purple-200 dark:bg-purple-800 rounded-full opacity-40 animate-bounce"></div>
      <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-pink-200 dark:bg-pink-800 rounded-full opacity-50 animate-pulse"></div>
      <div className="absolute bottom-32 right-1/3 w-24 h-24 bg-indigo-200 dark:bg-indigo-800 rounded-full opacity-30 animate-bounce"></div>
      
      {/* Moving gradient orbs */}
      <div className="absolute top-1/4 left-1/2 w-32 h-32 bg-gradient-to-r from-blue-300 to-purple-300 dark:from-blue-700 dark:to-purple-700 rounded-full opacity-20 animate-ping"></div>
      <div className="absolute bottom-1/4 right-1/4 w-28 h-28 bg-gradient-to-r from-pink-300 to-indigo-300 dark:from-pink-700 dark:to-indigo-700 rounded-full opacity-25 animate-pulse"></div>
    </div>
  );
};

export default AnimatedBackground;
