interface ItemDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ItemDetailPage({ params }: ItemDetailPageProps) {
  const { id } = await params;

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      <main className="container mx-auto w-full max-w-3xl py-16 px-8">
        {/* Page Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-black dark:text-zinc-50">
            Item Details
          </h1>
          <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
            Viewing item: {id}
          </p>
        </header>

        {/* Layout Shell */}
        <div className="space-y-4">
          {/* TODO: Fetch item by id using fetchItemById(id) */}
          {/* TODO: Handle loading state - use LoadingState component */}
          {/* TODO: Handle error state - use ErrorState component */}
          {/* TODO: Handle not found state - when item doesn't exist */}
          {/* TODO: Render ItemCard or detailed item view with fetched item data */}
        </div>
      </main>
    </div>
  );
}
