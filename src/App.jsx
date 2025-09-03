import Random from './component/Random'
import Tag from './component/Tag'

function App() {
  return (
    <div className="overflow-x-hidden w-full min-h-screen flex flex-col items-center bg-gradient-to-br from-gray-900 via-gray-800 to-black">

      <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 drop-shadow-lg tracking-wide text-center mt-10">
       🎉 RANDOM GIFS GENERATOR 🎉
     </h1>

      <div className="flex flex-col w-full items-center gap-y-10 mt-8">
        <Random />
        <Tag />
      </div>
    </div>
  )
}

export default App

