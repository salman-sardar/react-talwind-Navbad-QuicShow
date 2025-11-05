import React from "react";
import Navbar from "./component/Navbar";
import { Route, Routes, useLocation, useSearchParams } from "react-router-dom";
import Movies from "./Pages/Movies";
import Favourite from "./Pages/Favourite";
import MyBooking from "./Pages/MyBooking";
import Home from "./Pages/Home";
import SeatLayout from "./Pages/SeatLayout";
import Footer from "./component/Footer";
import { Toaster } from "react-hot-toast";
import MovieDetails from "./Pages/MovieDetails";
const App = () => {
  const isadminRoute = useLocation().pathname.startsWith("/admin");

  return (
    <>
      <Toaster />
      {!isadminRoute && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
        <Route path="/movies/:id/:date" element={<SeatLayout />} />
        <Route path="/my-booking" element={<MyBooking />} />
        <Route path="/favorite" element={<Favourite />} />
      </Routes>

      {!isadminRoute && <Footer />}
    </>
  );
};

export default App;
