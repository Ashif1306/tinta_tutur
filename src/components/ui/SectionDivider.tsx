export default function SectionDivider() {
  return (
    <div className="w-full flex justify-center">
      <div
        className="h-px w-full max-w-7xl mx-6 md:mx-12"
        style={{
          background:
            "linear-gradient(to right, transparent, var(--color-cream-dark), transparent)",
        }}
      />
    </div>
  );
}
