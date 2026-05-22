import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Movies from "./components/Movies";
import WatchList from "./components/WatchList";
import Banner from "./components/Banner";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {

  let [watchlist, setWatchList] = useState([]);

  let handleAddtoWatchlist = (movieObj) => {

    let newWatchList = [...watchlist, movieObj];
    localStorage.setItem('moviesApp',JSON.stringify(newWatchList))
    setWatchList(newWatchList);
    console.log(newWatchList);
  };

  
  let handleRemoveFromWatchList = (movieObj) => {
    let filteredWatchlist = watchlist.filter((movie) => {
      return movie.id != movieObj.id;
    });

    localStorage.setItem("moviesApp", JSON.stringify(filteredWatchlist));
    setWatchList(filteredWatchlist);
    console.log(filteredWatchlist);
  };

 useEffect(() => {
  const moviesFromLocalStorage =
    JSON.parse(localStorage.getItem("moviesApp"));
  setWatchList(moviesFromLocalStorage);
},[]);


  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
               
                <Banner />
                <Movies handleAddtoWatchList={handleAddtoWatchlist} handleRemoveFromWatchList={handleRemoveFromWatchList} watchlist={watchlist} />
              </>
            }
          />
          <Route path="/watchList" element={<WatchList  watchlist={watchlist} setWatchList={setWatchList} handleRemoveFromWatchList={handleRemoveFromWatchList} />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
