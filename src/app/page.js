"use client";
import {useState} from "react";
import SearchBar from "./components/SearchBar";
import RecipeCard from "./components/RecipeCard";
import {fetchRecipes} from "./utils/fetchRecipes";
import Loader from "./components/Loader";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    try {
      setError("");
      setLoading(true); // show loader
      const data = await fetchRecipes(query);
      // Ensure we have a valid results array
      const results = data?.results || [];
      setRecipes(results);
      setLoading(false); // hide loader after successful fetch
    } catch (err) {
      setError(err.message);
      setRecipes([]); // Clear recipes on error
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-amber-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400/20 to-amber-400/20"></div>
        <div className="relative px-6 pt-16 pb-12 mx-auto max-w-7xl">
          <div className="text-center">
            <div className="mb-8">
              <span className="text-6xl mb-4 block animate-bounce">🍽️</span>
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-4">
                Recipe Finder
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Discover delicious recipes from around the world. Search by ingredients, cuisine, or
                dish name.
              </p>
            </div>
            <SearchBar value={query} onChange={setQuery} onSearch={handleSearch} />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-6 pb-16">
        <div className="mx-auto max-w-7xl">
          {error && (
            <div className="mb-8 p-4 bg-red-50 border-l-4 border-red-400 rounded-r-lg">
              <p className="text-red-700 flex items-center">
                <span className="mr-2">⚠️</span>
                {error}
              </p>
            </div>
          )}

          {isLoading && <Loader />}

          {!isLoading && recipes && recipes.length > 0 && (
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Found {recipes.length} Delicious Recipes
                </h2>
                <p className="text-gray-600">Click on any recipe to see the full details</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {recipes.map((recipe, index) => (
                  <div
                    key={`recipe-${recipe.id || index}`}
                    className="animate-fade-in-up"
                    style={{animationDelay: `${index * 100}ms`}}>
                    <RecipeCard recipe={recipe} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {!isLoading && (!recipes || recipes.length === 0) && query && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-semibold text-gray-700 mb-2">No recipes found</h3>
              <p className="text-gray-500">Try searching with different keywords or ingredients</p>
            </div>
          )}

          {!query && !isLoading && (!recipes || recipes.length === 0) && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">👋</div>
              <h3 className="text-2xl font-semibold text-gray-700 mb-2">
                Welcome to Recipe Finder!
              </h3>
              <p className="text-gray-500">Start by searching for your favorite recipes above</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
