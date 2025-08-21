export default function SearchBar({ searchQuery, handleSearchChange }) {
  return (
    <div className="flex flex-col items-center space-y-4 mb-6">
      <input
        type="text"
        placeholder="Search by candidate email..."
        value={searchQuery}
        onChange={handleSearchChange}
        className="w-full sm:w-80 md:w-96 lg:w-1/2 p-3 border rounded-lg border-gray-300 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
      />
    </div>
  );
}
