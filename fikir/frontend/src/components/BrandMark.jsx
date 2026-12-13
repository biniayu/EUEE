export default function BrandMark({ className = 'h-9 w-9' }) {
  return (
    <img
      src="/favicon.svg"
      alt=""
      aria-hidden="true"
      className={`shrink-0 rounded-xl ${className}`}
    />
  );
}
