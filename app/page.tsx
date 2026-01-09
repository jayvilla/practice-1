export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      <main className="container mx-auto w-full max-w-3xl py-16 px-8">
        {/* Page Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-black dark:text-zinc-50">
            Items List
          </h1>
          <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
            Browse and view item details
          </p>
        </header>

        {/* Layout Shell */}
        <div className="space-y-4">
          {/* TODO: Fetch and display list of items */}
          {/* TODO: Handle loading state - use LoadingState component */}
          {/* TODO: Handle error state - use ErrorState component */}
          {/* TODO: Handle empty state - display message when no items */}
          {/* TODO: Render ItemList component with fetched items */}
        </div>
      </main>
    </div>
  );
}