export default function SearchBar({ searchQuery, handleSearchChange }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Search by candidate email..."
        value={searchQuery}
        onChange={handleSearchChange}
        className="p-2 border rounded"
      />
    </div>
  );
}
