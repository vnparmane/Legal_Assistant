export default function WelcomeBanner({ hearingsCount, draftsCount }: { hearingsCount: number; draftsCount: number }) {
  return (
    <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-outline-variant pb-6">
      <div>
        <p className="font-label-md text-label-md text-on-surface-variant mb-1 uppercase tracking-wider">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
        <h2 className="font-headline-lg text-headline-lg text-primary">Welcome back, Advocate Sharma.</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-2 max-w-2xl">
          You have {hearingsCount} hearings scheduled this week and {draftsCount} drafts pending review.
        </p>
      </div>
    </section>
  );
}