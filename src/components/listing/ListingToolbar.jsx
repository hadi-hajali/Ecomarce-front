export default function ListingToolbar({
  total,
  sort,
  onSortChange,
}) {
  return (
    <div className="mb-6 flex items-center justify-between">

      <p className="text-sm text-gray-500">
        Showing {total} results
      </p>

      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        className="bg-white p-2 text-sm"
      >
        <option value="default">Sort by</option>
        <option value="asc">Price: Low to High</option>
        <option value="desc">Price: High to Low</option>
        <option value="latest">Latest</option>
      </select>

    </div>
  );
}