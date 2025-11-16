export default function MeaningCard({ meaning }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mt-6">
      <div className="flex items-center gap-4 mb-4">
        <h3 className="text-2xl font-bold italic text-gray-900 dark:text-gray-100 capitalize">
          {meaning.partOfSpeech}
        </h3>
        <hr className="flex-grow border-t border-gray-300 dark:border-gray-600" />
      </div>
      
      <h4 className="text-lg font-semibold text-gray-600 dark:text-gray-400 mb-3">
        Meaning
      </h4>
      <ul className="list-disc pl-5 space-y-4">
        {meaning.definitions.map((d, i) => (
          <li key={i}>
            <p className="text-gray-800 dark:text-gray-200">{d.definition}</p>
            {d.example && (
              <p className="text-sm italic text-gray-500 dark:text-gray-400 mt-1">
                “{d.example}”
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}