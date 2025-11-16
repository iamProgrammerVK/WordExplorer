export default function Favorites({ list, onSelect, onRemove }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
        Favorites
      </h2>
      
      {list.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 italic">
          You haven't favorited any words yet.
        </p>
      ) : (
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {list.map((f) => (
            <li key={f.word} className="flex justify-between items-center py-3">
              <button 
                className="text-lg font-medium text-blue-600 dark:text-blue-400 hover:underline" 
                onClick={() => onSelect(f.word)}
              >
                {f.word}
              </button>
              <button 
                onClick={() => onRemove(f.word)} 
                className="px-3 py-1 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-gray-700 rounded-full transition-colors"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}