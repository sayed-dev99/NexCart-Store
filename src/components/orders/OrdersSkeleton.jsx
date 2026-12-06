const OrdersSkeleton = () => {
  return (
    <div className="space-y-5">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="animate-pulse overflow-hidden rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-5"
        >
          <div className="flex justify-between gap-4">
            <div className="space-y-2">
              <div className="h-3 w-20 rounded bg-[var(--nc-bg-hover)]" />
              <div className="h-4 w-32 rounded bg-[var(--nc-bg-hover)]" />
            </div>
            <div className="h-7 w-24 rounded-full bg-[var(--nc-bg-hover)]" />
          </div>

          <div className="my-7 flex justify-between gap-3">
            {[1, 2, 3, 4, 5].map((step) => (
              <div
                key={step}
                className="h-8 w-8 rounded-full bg-[var(--nc-bg-hover)]"
              />
            ))}
          </div>

          <div className="flex gap-3">
            <div className="h-16 w-16 rounded-xl bg-[var(--nc-bg-hover)]" />
            <div className="flex-1 space-y-2 pt-2">
              <div className="h-3 w-2/3 rounded bg-[var(--nc-bg-hover)]" />
              <div className="h-3 w-1/3 rounded bg-[var(--nc-bg-hover)]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrdersSkeleton;
