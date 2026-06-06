import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import FavouriteList from "./components/FavouriteList";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);



  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(
        `http://www.omdbapi.com/?s=${searchTerm}&apikey=ffe941ed`,
      );
      const data = await res.json();

      setMovies(data.Search || []);
      console.log(movies);
    };
    const timer = setTimeout(() => {
      if(!searchTerm) return
      fetchData();
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold text-center text-indigo-400 mb-6">
        Movie Search App
      </h1>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <MovieList movies={movies} />
      {<FavouriteList/> && <h1>Favourite Movies List</h1>}
      <FavouriteList />
    
    </div>
  );
}

export default App;
