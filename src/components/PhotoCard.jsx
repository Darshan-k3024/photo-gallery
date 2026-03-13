function PhotoCard({ photo, isFav, onToggle }) {

  return (
    <div className="border rounded p-2">

      <img
        src={photo.download_url}
        alt={photo.author}
        className="w-full h-48 object-cover"
      />

      <div className="flex justify-between items-center mt-2">

        <p className="text-sm">{photo.author}</p>

        <button
          onClick={() => onToggle(photo.id)}
          className="text-lg"
        >
          {isFav ? "❤️" : "🤍"}
        </button>

      </div>

    </div>
  );

}

export default PhotoCard;