import React from "react";
import Spinner from "./Spinner";
import useGif from "../hooks/useGif";

const Random = () => {
  const { gif, loading, fetchData } = useGif();

  return (
    <div className="w-11/12 md:w-1/2 relative bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl border border-gray-700 shadow-xl flex flex-col items-center gap-y-6 p-6">

      <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-500 to-blue-600 drop-shadow-lg text-center mt-4">
  🎲 A Random Gif 🎲
</h1>


      {loading ? <Spinner /> : <img src={gif} width={200} alt="random gif" />}

      <button
        onClick={fetchData}
        className="w-10/12 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-lg font-semibold py-2 rounded-xl shadow-md 
             hover:from-purple-600 hover:to-pink-500 
             transform hover:scale-105 transition-all duration-300"
      >
        Generate
      </button>
    </div>
  );
};

export default Random;
