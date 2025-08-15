import {fetchRecipeDetails} from "../../utils/fetchRecipeDetails";
import Link from "next/link";

export default async function RecipePage({params}) {
  const {id} = await params;

  let recipe;
  let error = null;

  try {
    recipe = await fetchRecipeDetails(id);
  } catch (err) {
    error = err.message;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-amber-50">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-orange-100 sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center space-x-2 text-orange-600 hover:text-orange-700 transition-colors">
              <span className="text-xl">←</span>
              <span className="font-semibold">Back to Search</span>
            </Link>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🍽️</span>
              <span className="font-bold text-xl gradient-text">Recipe Finder</span>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <div className="text-6xl mb-6">😞</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Recipe Not Found</h1>
            <p className="text-lg text-gray-600 mb-6">{error}</p>
            <Link
              href="/"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-amber-600 transform hover:scale-105 transition-all duration-300 shadow-lg">
              <span className="mr-2">←</span>
              Back to Search
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-amber-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-orange-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center space-x-2 text-orange-600 hover:text-orange-700 transition-colors">
            <span className="text-xl">←</span>
            <span className="font-semibold">Back to Search</span>
          </Link>
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🍽️</span>
            <span className="font-bold text-xl gradient-text">Recipe Finder</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-8">
          <div className="relative">
            <img src={recipe.image} alt={recipe.title} className="w-full h-96 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
                {recipe.title}
              </h1>
              <div className="flex items-center space-x-6 text-white/90">
                <div className="flex items-center space-x-2">
                  <span className="text-xl">⏱️</span>
                  <span className="font-medium">{recipe.readyInMinutes || 30} mins</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xl">👥</span>
                  <span className="font-medium">{recipe.servings || 4} servings</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xl">⭐</span>
                  <span className="font-medium">4.8</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Ingredients Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-24">
              <div className="flex items-center space-x-3 mb-6">
                <span className="text-3xl">🥕</span>
                <h2 className="text-2xl font-bold text-gray-800">Ingredients</h2>
              </div>

              <ul className="space-y-3">
                {recipe.extendedIngredients && Array.isArray(recipe.extendedIngredients) ? (
                  recipe.extendedIngredients.map((ing, index) => (
                    <li
                      key={`ingredient-${index}-${ing.id || ing.name || ing.original}`}
                      className="flex items-start space-x-3 p-3 rounded-xl hover:bg-orange-50 transition-colors">
                      <span className="flex-shrink-0 w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </span>
                      <span className="text-gray-700 leading-relaxed">{ing.original}</span>
                    </li>
                  ))
                ) : (
                  <li className="text-gray-500 italic">
                    No ingredients available for this recipe.
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* Instructions Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center space-x-3 mb-8">
                <span className="text-3xl">👨‍🍳</span>
                <h2 className="text-2xl font-bold text-gray-800">Instructions</h2>
              </div>

              <div className="prose prose-lg max-w-none">
                <div
                  className="text-gray-700 leading-relaxed space-y-4"
                  dangerouslySetInnerHTML={{
                    __html:
                      recipe.instructions
                        ?.replace(/<ol>/g, '<ol class="space-y-4 counter-reset: step-counter">')
                        .replace(
                          /<li>/g,
                          '<li class="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl">'
                        ) ||
                      '<p class="text-gray-500 italic">Instructions not available for this recipe.</p>',
                  }}
                />
              </div>
            </div>

            {/* Nutrition Info (if available) */}
            {recipe.nutrition && (
              <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">
                <div className="flex items-center space-x-3 mb-6">
                  <span className="text-3xl">📊</span>
                  <h2 className="text-2xl font-bold text-gray-800">Nutrition Info</h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-orange-50 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-orange-600">
                      {recipe.nutrition.calories || "N/A"}
                    </div>
                    <div className="text-sm text-gray-600">Calories</div>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {recipe.nutrition.protein || "N/A"}
                    </div>
                    <div className="text-sm text-gray-600">Protein</div>
                  </div>
                  <div className="bg-green-50 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {recipe.nutrition.carbs || "N/A"}
                    </div>
                    <div className="text-sm text-gray-600">Carbs</div>
                  </div>
                  <div className="bg-yellow-50 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-yellow-600">
                      {recipe.nutrition.fat || "N/A"}
                    </div>
                    <div className="text-sm text-gray-600">Fat</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
