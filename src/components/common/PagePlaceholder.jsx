/**
 * NexCart - Page Placeholder
 *
 * Temporary component used while individual pages
 * are being developed.
 *
 * Replace each placeholder with its actual page UI
 * as the storefront development progresses.
 */

const PagePlaceholder = ({ title, description }) => {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-xl text-center space-y-5">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-(--nc-border) bg-(--nc-bg-card)">
          <span className="text-3xl font-black text-(--nc-primary)">N</span>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-(--nc-primary)">
            NexCart Storefront
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-(--nc-text-primary)">
            {title}
          </h1>

          <p className="text-sm leading-7 text-(--nc-text-secondary)">
            {description}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-(--nc-border) bg-(--nc-bg-card) px-4 py-2 text-xs font-medium text-(--nc-text-muted)">
          <span className="h-2 w-2 rounded-full bg-(--nc-primary)" />
          Page route is configured
        </div>
      </div>
    </main>
  );
};

export default PagePlaceholder;
