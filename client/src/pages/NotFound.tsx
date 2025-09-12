export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <h1 className="text-2xl font-bold mb-2">Page not found</h1>
      <p className="text-stone-600 mb-4">The page you are looking for doesn't exist.</p>
      <a href="/" className="text-amber-600 hover:underline">Go back home</a>
    </div>
  );
}