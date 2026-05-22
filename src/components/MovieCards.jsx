import React from "react";

function MovieCards({
  movieObj,
  poster_path,
  name,
  handleAddtoWatchList,
  handleRemoveFromWatchList,
  watchlist,
}) {
  function doesContain(movieObj) {
    for (let i = 0; i < watchlist.length; i++) {
      if (watchlist[i].id === movieObj.id) {
        return true;
      }
    }
    return false;
  }

  return (
    <div
      className="relative h-[50vh] w-[150px] bg-cover bg-center rounded-xl hover:scale-110 duration-300 hover:cursor-pointer flex flex-col justify-between items-end"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${poster_path})`,
      }}
    >
      {doesContain(movieObj) ? (
        <div
          onClick={() => handleRemoveFromWatchList(movieObj)}
          className="flex justify-center items-center h-8 w-8 rounded-lg bg-gray-900/60 m-2"
        >
          ❌
        </div>
      ) : (
        <div
          onClick={() => handleAddtoWatchList(movieObj)}
          className="flex justify-center items-center h-8 w-8 rounded-lg bg-gray-900/60 m-2"
        >
          😍
        </div>
      )}

      <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/80 to-transparent text-white text-sm font-semibold p-2 rounded-b-xl text-center">
        {name}
      </div>
    </div>
  );
}

export default MovieCards;
