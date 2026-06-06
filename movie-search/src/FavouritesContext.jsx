import { createContext, useState } from "react";
 

export const FavouritesContext = createContext();

export function FavouritesProvider({ children }){
    const [favourites, setFavourites] = useState([]);

    function addFavourite(movie){
        setFavourites([...favourites, movie])
        console.log(favourites)
    }
    function removeFavourite(id) {
      const remove = () =>
        favourites.filter((fav) => fav.imdbID !== id);
      setFavourites(remove);
    }
    return(
        <FavouritesContext.Provider value={{favourites, addFavourite, removeFavourite}} >
            {children}
        </FavouritesContext.Provider>
    )
}




