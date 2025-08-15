export async function fetchRecipes(query) {
  const API_KEY = process.env.NEXT_PUBLIC_SPOONACULAR_KEY;
  const url = `https://api.spoonacular.com/recipes/complexSearch?query=${query}&number=12&apiKey=${API_KEY}`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "Recipe-Finder-App",
      },
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      if (res.status === 402) {
        throw new Error("API quota exceeded. Please try again later.");
      }
      if (res.status === 404) {
        throw new Error("No recipes found for your search.");
      }
      throw new Error(`Failed to fetch recipes (${res.status})`);
    }

    return res.json();
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Request timed out. Please check your internet connection and try again.");
    }
    throw error;
  }
}
