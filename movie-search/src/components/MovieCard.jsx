import { useContext } from "react";
import { FavouritesContext } from "../FavouritesContext";


export default function MovieCard({ movie }) {

  const {addFavourite} = useContext(FavouritesContext);

  return (
    <div className="overflow-hidden bg-gray-800 rounded-lg cursor-pointer hover:scale-105 transition-transform duration-200">
      {movie.Poster ? <img className="w-full  h-64 object-cover" src={movie.Poster} /> : <h3>No Poster exist</h3>}
      <h2 className="text-xs text-gray-400 px-2 pb-2">{movie.Year}</h2>
      <h2 className="text-sm font-bold text-white px-2 pt-2">{movie.Title}</h2>
      <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm py-1 mt-1" onClick={()=>{addFavourite(movie)}}>Add to Favourite</button>
    </div>
  );
}
