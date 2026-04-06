import React from 'react';
import Navbar from '../component/NavSec';

function HomePage() {
  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Home content */}
      <div className="p-10 text-center">
        <h2 className="text-2xl font-semibold mb-4">
          Welcome to MyApp
        </h2>
        <p>
          This is the home page.  
          Please sign in or login to continue.
        </p>
      </div>
    </div>
  );
}

export default HomePage;
