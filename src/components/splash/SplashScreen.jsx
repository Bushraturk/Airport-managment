// import React from 'react';
// // import login page


// const SplashScreen = () => {
//   return (
//     <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
//       <div className="text-6xl font-bold">✈️</div>
//       <h1 className="text-4xl font-bold mt-4">Airport Management</h1>
//       <p className="text-lg mt-2">Loading...</p>
      
//     </div>
//   );
// };

// export default SplashScreen;

import React from 'react';

const SplashScreen = () => {
  return (
    // Full-screen container, centered content, dark background
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
      
      {/* Airport icon with responsive size */}
      <div className="text-6xl sm:text-7xl md:text-8xl font-bold animate-bounce">
        ✈️
      </div>

      {/* Main title with responsive font sizes and spacing */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-4 text-center text-gray-100">
        Airport Management
      </h1>

      {/* Loading text */}
      <p className="text-base sm:text-lg md:text-xl mt-2 text-gray-300 text-center">
        Loading...
      </p>

      {/* Optional: animated loader bar */}
      <div className="w-24 sm:w-32 md:w-40 h-1 bg-blue-600 rounded-full mt-6 animate-pulse"></div>
    </div>
  );
};

export default SplashScreen;

