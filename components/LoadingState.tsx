export default function LoadingState() {
  // Basic loading skeleton UI only - no logic needed
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="space-y-4">
        <div className="h-8 w-64 animate-pulse rounded bg-gray-200"></div>
        <div className="h-4 w-48 animate-pulse rounded bg-gray-200"></div>
        <div className="h-4 w-56 animate-pulse rounded bg-gray-200"></div>
      </div>
    </div>
  );
}
