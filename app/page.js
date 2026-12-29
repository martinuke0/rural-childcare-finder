export default function Home() {
  return (
    <div className="min-h-screen bg-yellow-50 p-8">
      <h1 className="text-4xl font-bold mb-4">Rural Childcare Finder</h1>
      <p className="mb-6">Find available care where options are scarce.</p>
      <form className="max-w-md space-y-4 bg-white p-6 rounded">
        <input className="w-full p-2 border" placeholder="Zip code" />
        <input className="w-full p-2 border" placeholder="Child age" />
        <input className="w-full p-2 border" placeholder="Days needed" />
        <button className="bg-yellow-600 text-white px-4 py-2">Search Providers</button>
      </form>
    </div>
  );
}
