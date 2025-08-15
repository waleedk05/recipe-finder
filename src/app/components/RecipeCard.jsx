import Link from "next/link";

export default function RecipeCard({recipe}) {
  return (
    <div className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100">
      <div className="relative overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-4 right-4">
          <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
            <span className="text-orange-500 text-xl">❤️</span>
          </div>
        </div>
      </div>

      <div className="p-6">
        <h2 className="font-bold text-xl mb-3 text-gray-800 line-clamp-2 group-hover:text-orange-600 transition-colors duration-300">
          {recipe.title}
        </h2>

        <div className="flex items-center justify-between">
          <Link
            href={`/recipe/${recipe.id}`}
            className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-full hover:from-orange-600 hover:to-amber-600 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg group/link">
            <span className="mr-2">View Recipe</span>
            <span className="group-hover/link:translate-x-1 transition-transform duration-300">
              →
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
