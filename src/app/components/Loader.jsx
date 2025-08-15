export default function Loader() {
  return (
    <div className="flex flex-col justify-center items-center my-16">
      <div className="relative">
        {/* Outer ring */}
        <div className="w-20 h-20 border-4 border-orange-200 rounded-full animate-spin"></div>
        {/* Inner ring */}
        {/* Center dot */}
        <div className="absolute inset-6 w-8 h-8 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full animate-pulse"></div>
      </div>

      <div className="mt-6 text-center">
        <p className="text-lg font-semibold text-gray-700 animate-pulse">
          🍳 Cooking up some recipes...
        </p>
        <p className="text-sm text-gray-500 mt-2">This won't take long!</p>
      </div>

      {/* Floating food emojis */}
      <div className="absolute">
        <div className="animate-bounce" style={{animationDelay: "0s", animationDuration: "2s"}}>
          🥕
        </div>
      </div>
      <div className="absolute ml-12">
        <div className="animate-bounce" style={{animationDelay: "0.5s", animationDuration: "2s"}}>
          🍅
        </div>
      </div>
      <div className="absolute -ml-12">
        <div className="animate-bounce" style={{animationDelay: "1s", animationDuration: "2s"}}>
          🥬
        </div>
      </div>
    </div>
  );
}
