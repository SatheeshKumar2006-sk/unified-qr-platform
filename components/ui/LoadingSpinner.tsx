export default function LoadingSpinner() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>

        <p className="text-lg font-semibold text-gray-600">
          Loading...
        </p>
      </div>
    </main>
  );
}