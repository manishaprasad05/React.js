import {memo} from "react";
const MovieCard=memo(
    function MovieCard({title,releasedyear})
    {
    console.log("MovieCard redere");
    return(
        <div>
            <h3>Movie title:{title}</h3>
            <p>Released Year:{releasedyear}</p>
            </div>
        )
    }
);
export default MovieCard;