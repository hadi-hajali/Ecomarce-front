import placeholder from "../../assets/placeholder.png";

export default function ProductImage({ image, name }) {
  return (
    <div className="flex aspect-square items-center justify-center rounded bg-[#F6F6F6] p-10">
      <img
        src={image || placeholder}
        alt={name}
        className="h-full w-full object-contain"
        onError={(e) => {
          if (e.currentTarget.src !== placeholder) {
            e.currentTarget.src = placeholder;
          }
        }}
      />
    </div>
  );
}