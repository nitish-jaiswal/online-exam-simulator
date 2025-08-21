export default function ControlsBar({ search, setSearch, sortBy, setSortBy, sections, selectedSections, setSelectedSections }) {
  const toggleSection = (id) => {
    if (selectedSections.includes(id)) {
      setSelectedSections(selectedSections.filter((s) => s !== id));
    } else {
      setSelectedSections([...selectedSections, id]);
    }
  };

  return (
    <div className="flex flex-col gap-4 mb-6">
      {/* Search + Sort Row */}
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Search questions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-3 py-2 w-1/3 bg-white text-black"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border rounded px-3 py-2 bg-white text-black"
        >
          <option value="asc">Sort A → Z</option>
          <option value="desc">Sort Z → A</option>
        </select>
      </div>

      {/* Section Filter */}
      <div className="flex flex-wrap gap-3">
        {sections.map((s) => (
          <label key={s.sectionId} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={selectedSections.includes(s.sectionName)}
              onChange={() => toggleSection(s.sectionName)}
            />
            {s.sectionName}
          </label>
        ))}
      </div>
    </div>
  );
}
