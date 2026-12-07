export default function ProductFilters({
  maxPrice,
  onPriceChange,
}) {
  return (
    <aside className="w-full rounded border border-gray-200 p-4">

      <h3 className="mb-4 font-medium">Price</h3>

      <input
        type="range"
        min="0"
        max="200"
        value={maxPrice}
        onChange={(e) => onPriceChange(Number(e.target.value))}
        className="w-full accent-black"
      />

      <div className="mt-3 flex justify-between text-sm">
        <span>$0</span>
        <span>${maxPrice}</span>
      </div>

    </aside>
  );
}