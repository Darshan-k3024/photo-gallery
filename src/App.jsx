import { useState, useReducer, useEffect, useMemo, useCallback } from "react";
import useFetchPhotos from "./hooks/useFetchPhotos";
import { favouriteReducer } from "./reducer/favouriteReducer";
import PhotoGrid from "./components/PhotoGrid";

function App() {

  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  const [favourites, dispatch] = useReducer(
    favouriteReducer,
    JSON.parse(localStorage.getItem("favs")) || []
  );

  // save favourites in localStorage
  useEffect(() => {
    localStorage.setItem("favs", JSON.stringify(favourites));
  }, [favourites]);

  // toggle favourite
  const handleToggleFav = useCallback((id) => {
    dispatch({
      type: "TOGGLE_FAV",
      payload: id
    });
  }, []);

  // filter photos
  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [photos, search]);

  if (loading) {
    return <p className="p-6">Loading photos...</p>;
  }

  if (error) {
    return <p className="p-6">{error}</p>;
  }

  return (

    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-2xl font-semibold mb-4">
        Photo Gallery
      </h1>

      <input
        type="text"
        placeholder="Search by author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 w-full rounded"
      />

      <PhotoGrid
        photos={filteredPhotos}
        favourites={favourites}
        onToggleFav={handleToggleFav}
      />

    </div>

  );

}

export default App;