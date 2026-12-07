export default function ProductDescription({ description }) {
  return (
    <section className="grid gap-8 py-16 md:grid-cols-[200px_1fr]">

      {/* Sidebar */}
      <div>
        <div className="rounded bg-gray-100 px-4 py-3 text-sm font-medium">
          Details
        </div>
      </div>

      {/* Description */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">
          Detail
        </h2>

        <p className="whitespace-pre-line text-sm leading-7 text-gray-600">
          {description || "No description available."}
        </p>
      </div>

    </section>
  );
}