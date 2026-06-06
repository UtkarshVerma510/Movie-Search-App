import { useContext } from "react";
import { FavouritesContext } from "../FavouritesContext";

export default function FavouriteList() {
  const { favourites, removeFavourite } = useContext(FavouritesContext);

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-4"> Favourites</h2>
      <div className=" grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {favourites.map((mov) => (
          <div className="bg-gray-800 rounded-lg overflow-hidden" key={mov.imdbID}>
            <img className="text-sm font-bold text-white px-2 pt-2" src={mov.Poster} />
            <h2>{mov.Title}</h2>
            <h2>{mov.Year}</h2>
            <button className="w-full bg-red-600 hover:bg-red-700 text-white text-sm py-1 mt-1"
              onClick={() => {
                removeFavourite(mov.imdbID);
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
