import React from 'react';

function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 border-b">
      {/* Left side */}
      <h1 className="text-xl font-bold">MyApp</h1>

      {/* Right side buttons */}
      <div className="flex gap-4">
        <button className="border px-4 py-2 rounded">
          Sign In
        </button>

        <button className="bg-black text-white px-4 py-2 rounded">
          Login
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
