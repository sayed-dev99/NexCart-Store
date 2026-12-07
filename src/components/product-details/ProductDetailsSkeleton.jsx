const ProductDetailsSkeleton = () => (
  <main className="mx-auto max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8">
    <div className="mb-8 h-4 w-28 rounded bg-[var(--nc-bg-secondary)]" />
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="aspect-[4/3] rounded-2xl bg-[var(--nc-bg-secondary)]" />
      <div className="space-y-5">
        <div className="h-5 w-32 rounded bg-[var(--nc-bg-secondary)]" />
        <div className="h-10 w-4/5 rounded bg-[var(--nc-bg-secondary)]" />
        <div className="h-5 w-2/5 rounded bg-[var(--nc-bg-secondary)]" />
        <div className="h-12 w-1/2 rounded bg-[var(--nc-bg-secondary)]" />
        <div className="h-24 rounded-xl bg-[var(--nc-bg-secondary)]" />
        <div className="h-12 rounded-xl bg-[var(--nc-bg-secondary)]" />
      </div>
    </div>
  </main>
);
export default ProductDetailsSkeleton;
