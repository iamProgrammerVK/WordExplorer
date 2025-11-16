import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar.jsx";
import MeaningCard from "./components/MeaningCard.jsx";
import Favorites from "./components/Favorites.jsx";
import RecentSearches from "./components/RecentSearches.jsx";
import WordCard from "./components/WordCard.jsx";
import Header from "./components/Header.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";
import { fetchWordData } from "./api/dictionary.js";

export default function App() {
  const [query, setQuery] = useState("");
  const [wordData, setWordData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [recent, setRecent] = useLocalStorage("recentWords", []);
  const [favorites, setFavorites] = useLocalStorage("favoriteWords", []);
  const [theme, setTheme] = useLocalStorage("theme", "light");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    // Also sets the attribute, just in case
    root.setAttribute("data-theme", theme);
  }, [theme]);

  // Reusable search function
  async function handleSearch(word) {
    if (!word) return;

    setLoading(true);
    setWordData(null); // Clear old results
    setError(null);

    try {
      const data = await fetchWordData(word);
      setWordData(data[0]);
      setError(null);

      // Add to recent searches
      if (!recent.includes(word)) {
        setRecent([word, ...recent].slice(0, 20));
      }
    } catch (err) {
      setError(`Word not found: "${word}"`);
      setWordData(null);
    } finally {
      setLoading(false);
    }
  }

  // Handle form submission
  function searchWord(e) {
    e.preventDefault();
    handleSearch(query);
  }

  // Handle click from Recent/Favorites
  function selectWord(word) {
    setQuery(word); 
    handleSearch(word);
  }

  function playAudio() {
    const audio = wordData?.phonetics?.find((p) => p.audio)?.audio;
    if (audio) new Audio(audio).play();
  }

  function toggleFavorite() {
    if (!wordData) return;
    const word = wordData.word;

    if (favorites.includes(word)) {
      setFavorites(favorites.filter((w) => w !== word));
    } else {
      setFavorites([word, ...favorites]);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Header theme={theme} setTheme={setTheme} />

      <main className="max-w-5xl mx-auto p-4">
        <SearchBar query={query} setQuery={setQuery} onSubmit={searchWord} />

        {loading && <p className="mt-4 text-center text-gray-500">Loading...</p>}
        {error && (
          <div className="mt-6 p-4 bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 rounded-lg">
            <p className="font-semibold text-center">{error}</p>
          </div>
        )}

        {wordData && (
          <>
            <WordCard
              wordData={wordData}
              onPlay={playAudio}
              onFavorite={toggleFavorite}
              isFav={favorites.includes(wordData.word)}
            />

            {wordData.meanings.map((m, i) => (
              <MeaningCard key={i} meaning={m} />
            ))}
          </>
        )}

        {/* Render Recent/Favorites only if there's no active search result/loading/error */}
        {!wordData && !loading && !error && (
          <>
            <RecentSearches
              list={recent}
              onSelect={selectWord}
              onClear={() => setRecent([])}
            />

            <Favorites
              list={favorites.map((w) => ({ word: w }))}
              onSelect={selectWord}
              onRemove={(w) => setFavorites(favorites.filter((f) => f !== w))}
            />
          </>
        )}
      </main>
    </div>
  );
}