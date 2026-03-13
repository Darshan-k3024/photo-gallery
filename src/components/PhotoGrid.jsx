import PhotoCard from "./PhotoCard";

function PhotoGrid({ photos, favourites, onToggleFav }) {

  return (

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">

      {photos.map((photo) => (

        <PhotoCard
          key={photo.id}
          photo={photo}
          isFav={favourites.includes(photo.id)}
          onToggle={onToggleFav}
        />

      ))}

    </div>

  );

}

export default PhotoGrid;