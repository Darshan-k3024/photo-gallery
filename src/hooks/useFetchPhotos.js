import { useState, useEffect } from "react";

function useFetchPhotos() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getPhotos() {
      try {
        // fetch photos from API
        const response = await fetch("https://picsum.photos/v2/list?limit=30");
        const data = await response.json();
        setPhotos(data);
      } catch (err) {
        setError("Failed to load photos");
      } finally {
        setLoading(false);
      }
    }

    getPhotos();
  }, []);

  return { photos, loading, error };
}

export default useFetchPhotos;