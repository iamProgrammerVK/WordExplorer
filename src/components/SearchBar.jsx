export default function SearchBar({ query, setQuery, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="pr-12 focus:ring-2 shadow-sm w-full relative mb-8 rounded-lg">
      {/* This is the input field.
        - `w-full`: Makes it take the full width.
        - `py-3 px-5`: Adds generous vertical (py) and horizontal (px) padding.
        - `pr-12`: Adds extra padding on the right to make space for the icon button.
        - `rounded-lg`: Gives it nice, soft rounded corners.
        - `shadow-sm`: Adds a subtle shadow.
        - `focus:ring-2 focus:ring-blue-500`: Adds a blue ring when the input is focused.
        - `dark:...` classes: Handles dark mode styling.
      */}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for any word..."
        className="hover:text-blue-700 w-full py-3 px-5 pr-12 border border-gray-300 rounded-lg shadow-sm 
                   focus:outline-none focus:ring-2 focus:ring-blue-500
                   dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100 dark:placeholder-gray-400"
      />

      {/* This is the icon button.
        - `absolute`: Positions it *inside* the relative form wrapper.
        - `top-0 right-0 h-full`: Makes it fit perfectly on the right side.
        - `flex items-center`: Centers the SVG icon vertically.
        - `text-blue-500`: Colors the icon.
        - `hover:text-blue-700`: Changes color on hover.
      */}
      <button
        type="submit"
        className="absolute top-0 right-0 h-full flex items-center justify-center px-4 text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-600"
        aria-label="Search" // Good for accessibility
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
      </button>
    </form>
  );
}