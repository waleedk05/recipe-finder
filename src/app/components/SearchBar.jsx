export default function SearchBar({value, onChange, onSearch}) {
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      onSearch();
    }
  };

  return (
    <div className="flex w-full max-w-2xl mx-auto mb-8">
      <div className="relative flex-1">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <span className="text-gray-400 text-xl">🔍</span>
        </div>
        <input
          type="text"
          placeholder="Search for recipes, ingredients, or cuisines..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          className="w-full pl-12 pr-4 py-4 text-lg rounded-l-2xl border-2 border-r-0 border-orange-200 focus:border-orange-400 focus:outline-none bg-white/80 backdrop-blur-sm shadow-lg transition-all duration-300 hover:shadow-xl focus:shadow-xl"
        />
      </div>
      <button
        onClick={onSearch}
        className="px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold rounded-r-2xl border-2 border-orange-400 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-orange-300">
        <span className="hidden sm:inline">Search Recipes</span>
        <span className="sm:hidden">Search</span>
      </button>
    </div>
  );
}
