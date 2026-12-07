const variants = {
  primary: "bg-ink text-white hover:bg-neutral-800",
  outline: "border border-neutral-300 text-ink hover:bg-neutral-100",
};

export default function Button({ variant = "primary", className = "", ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${variants[variant]} ${className}`}
      {...props}
    />
  );
}