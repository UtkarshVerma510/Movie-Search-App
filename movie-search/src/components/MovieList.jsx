import MovieCard from "./MovieCard";

export default function MovieList({movies}){
     

    if(!movies || movies.length ==0) return <p className="text-center text-gray-400 text-xl mt-10">No Movies found</p>
    return(
        <div className="grid grid-cols-4 lg:grid-cols-5 gap-4 px-4">
        {movies.map((movie)=>(
            <div key={movie.imdbID}>
            <MovieCard movie={movie} />
            </div>
        ))}
        </div>
    )
}