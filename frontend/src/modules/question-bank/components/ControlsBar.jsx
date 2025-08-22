import { useState } from "react";

export default function ControlsBar({
  search,
  setSearch,
  sortBy,
  setSortBy,
  sections,
  selectedSections,
  setSelectedSections,
}) {
  const [open, setOpen] = useState(false);

  const toggleSection = (name) => {
    if (name === "All") {
      setSelectedSections(sections.map((s) => s.sectionName));
    } else {
      if (selectedSections.includes(name)) {
        setSelectedSections(selectedSections.filter((s) => s !== name));
      } else {
        setSelectedSections([...selectedSections, name]);
      }
    }
  };

  return (
    <div className="flex flex-col gap-4 mb-6">
      {/* Search + Sort + Filter Row */}
      <div className="flex gap-4 items-center">
        {/* Search */}
        <input
          type="text"
          placeholder="Search questions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-3 py-2 w-1/3 bg-white text-black"
        />

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border rounded px-3 py-2 bg-white text-black"
        >
          <option value="asc">Sort A → Z</option>
          <option value="desc">Sort Z → A</option>
        </select>

        {/* Filter Dropdown */}
        <div className="relative w-1/3">
          <button
            onClick={() => setOpen(!open)}
            className="w-full border rounded px-3 py-2 bg-white text-black flex justify-between items-center"
          >
            {selectedSections.length === 0
              ? "Filter by section"
              : selectedSections.length === sections.length
              ? "All"
              : selectedSections.join(", ")}
            <span>▼</span>
          </button>

          {open && (
            <div className="absolute mt-1 w-full border rounded bg-white shadow-md max-h-60 overflow-y-auto z-10">
              {/* All Option */}
              <label
                key="All"
                className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedSections.length === sections.length}
                  onChange={() => toggleSection("All")}
                />
                All
              </label>

              {/* Actual Sections */}
              {sections.map((s) => (
                <label
                  key={s.sectionId}
                  className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedSections.includes(s.sectionName)}
                    onChange={() => toggleSection(s.sectionName)}
                  />
                  {s.sectionName}
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
