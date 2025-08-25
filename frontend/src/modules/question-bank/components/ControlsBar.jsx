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
      <div className="flex gap-4 items-center w-full">
        {/* Search */}
        <input
          type="text"
          placeholder="🔍 Search questions..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-cyan-300 rounded-lg px-4 py-2 w-1/3 bg-white text-gray-800 focus:ring-2 focus:ring-cyan-400 focus:outline-none shadow-sm"
        />

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-cyan-300 rounded-lg px-4 py-2 bg-white text-gray-800 focus:ring-2 focus:ring-cyan-400 focus:outline-none shadow-sm"
        >
          <option value="asc">⬆️ Sort A → Z</option>
          <option value="desc">⬇️ Sort Z → A</option>
        </select>

        {/* Filter Dropdown */}
        <div className="relative w-1/3">
          <button
            onClick={() => setOpen(!open)}
            className="w-full border border-cyan-300 rounded-lg px-4 py-2 bg-white text-gray-800 flex justify-between items-center focus:ring-2 focus:ring-cyan-400 focus:outline-none shadow-sm"
          >
            {selectedSections.length === 0
              ? "Filter by section"
              : selectedSections.length === sections.length
              ? "All"
              : selectedSections.join(", ")}
            <span className="text-cyan-500">▾</span>
          </button>

          {open && (
            <div className="absolute mt-1 w-full border border-cyan-200 rounded-lg bg-white shadow-lg max-h-60 overflow-y-auto z-10">
              {/* All Option */}
              <label
                key="All"
                className="flex items-center gap-2 px-4 py-2 hover:bg-cyan-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedSections.length === sections.length}
                  onChange={() => toggleSection("All")}
                  className="accent-cyan-500"
                />
                <span className="text-gray-800">All</span>
              </label>

              {/* Actual Sections */}
              {sections.map((s) => (
                <label
                  key={s.sectionId}
                  className="flex items-center gap-2 px-4 py-2 hover:bg-cyan-50 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedSections.includes(s.sectionName)}
                    onChange={() => toggleSection(s.sectionName)}
                    className="accent-cyan-500"
                  />
                  <span className="text-gray-800">{s.sectionName}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
