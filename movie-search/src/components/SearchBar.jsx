export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="flex justify-center mb-8">
      <input
        className="w-full max-w-lg px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-600 outline-none focus:border-indigo-500"
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}
