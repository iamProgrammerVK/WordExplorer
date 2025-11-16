export default function WordCard({ wordData, onPlay, onFavorite, isFav }) {
  const phoneticText = wordData.phonetic || wordData.phonetics?.find(p => p.text)?.text;

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mt-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">
            {wordData.word}
          </h1>
          {phoneticText && (
            <p className="text-xl text-blue-500 dark:text-blue-400 mt-1">
              {phoneticText}
            </p>
          )}
        </div>

        <div className="flex gap-3">
          <button
            className="p-2 rounded-full text-blue-500 hover:bg-blue-100 dark:text-blue-400 dark:hover:bg-gray-700 disabled:opacity-50"
            onClick={onPlay}
            disabled={!wordData?.phonetics?.find((p) => p.audio)?.audio}
            aria-label="Play audio"
          >
            <PlayIcon />
          </button>
          <button
            className={`p-2 rounded-full ${
              isFav
                ? "text-yellow-500 dark:text-yellow-400"
                : "text-gray-400 dark:text-gray-500"
            } hover:bg-yellow-100 dark:hover:bg-gray-700`}
            onClick={onFavorite}
            aria-label="Toggle favorite"
          >
            {isFav ? <StarIconFilled /> : <StarIconOutline />}
          </button>
        </div>
      </div>
    </div>
  );
}

// SVG Icons
function PlayIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z" />
    </svg>
  );
}

function StarIconOutline() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.31h5.518a.562.562 0 01.321.988l-4.202 3.288a.563.563 0 00-.172.53l1.634 5.73a.562.562 0 01-.84.622l-4.48-3.43a.563.563 0 00-.627 0L7.177 21.01a.562.562 0 01-.84-.622l1.634-5.73a.563.563 0 00-.172-.53L3.52 9.908a.562.562 0 01.321-.988h5.518a.563.563 0 00.475-.31L11.48 3.5z" />
    </svg>
  );
}

function StarIconFilled() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
    </svg>
  );
}