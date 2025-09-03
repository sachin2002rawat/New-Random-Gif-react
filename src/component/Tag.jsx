import React, { useState } from "react";
import Spinner from "./Spinner";
import useGif from "../hooks/useGif";

const Tag = () => {
  const [tag, setTag] = useState("");
  const { gif, loading, fetchData } = useGif(); // don't pass tag here

  return (
   <div className="w-11/12 md:w-1/2 relative bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 rounded-2xl border border-gray-300 shadow-lg flex flex-col items-center gap-y-6 p-6">

      <h1 className="mt-4 text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-700 via-gray-800 to-indigo-900 drop-shadow-md text-center tracking-wide">
  🎯 Random {tag} Gif
</h1>


      {loading ? <Spinner /> : <img src={gif} width="200" alt="gif" />}

      <input
        type="text"
        placeholder="Enter a tag"
        className="w-10/12 text-lg py-2 px-2 rounded-lg mb-3 text-center border border-black bg-white text-black"
        onChange={(event) => setTag(event.target.value)}
        value={tag}
      />

      <button
        onClick={() => fetchData(tag)}
        className="w-10/12 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-lg font-semibold py-2 rounded-xl shadow-md 
             hover:from-purple-600 hover:to-pink-500 
             transform hover:scale-105 transition-all duration-300"
      >
        Generate
      </button>
    </div>
  );
};

export default Tag;
