export default function AppliedFilters({
  filters = [],
  onRemove,
}) {
  return (
    <div className="mb-6">
      <h3 className="mb-3 text-sm font-medium">
        Applied Filters:
      </h3>

      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <div
            key={filter}
            className="flex items-center gap-3 rounded-full border px-3 py-2 text-sm"
          >
            <span>{filter}</span>

            <button
              onClick={() => onRemove(filter)}
              className="text-gray-500 hover:text-black"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}