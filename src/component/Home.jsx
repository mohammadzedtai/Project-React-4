import React, { useState } from "react";

function Home() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="h-[90vh] w-full flex flex-col items-center justify-center bg-gray-900 text-white">
      
      <h1 className="text-5xl mb-8 font-bold transition-all duration-300 hover:scale-105">
        Welcome Home 🚀
      </h1>

      <div className="mb-8 text-xl bg-gray-800 px-8 py-4 rounded-xl shadow-lg">
        Button clicked:
        <span className="ml-3 text-3xl font-bold text-blue-400">
          {count}
        </span>
      </div>

      <div className="flex gap-5">
        <button
          onClick={handleClick}
          className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg"
        >
          Click Me 🎯
        </button>

        <button
          onClick={handleReset}
          className="px-6 py-3 bg-red-500 rounded-lg hover:bg-red-600 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg"
        >
          Reset 🔄
        </button>
      </div>

    </div>
  );
}

export default Home;