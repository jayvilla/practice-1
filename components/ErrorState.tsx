interface ErrorStateProps {
  message?: string;
}

export default function ErrorState({ message }: ErrorStateProps) {
  // Basic error skeleton UI only - no logic needed
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="text-xl font-semibold text-red-600">
          Error occurred
        </div>
        {message && (
          <div className="mt-2 text-gray-600">
            {message}
          </div>
        )}
        {/* TODO: Add retry button/functionality if needed */}
      </div>
    </div>
  );
}
