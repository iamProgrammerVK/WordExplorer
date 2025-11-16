export default function RecentSearches({ list, onSelect, onClear }) {
  if (list.length === 0) return null;

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
          Recent Searches
        </h2>
        <button 
          className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline" 
          onClick={onClear}
        >
          Clear All
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {list.map((item) => (
          <button 
            key={item} 
            className="px-4 py-1.5 bg-gray-100 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors" 
            onClick={() => onSelect(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}