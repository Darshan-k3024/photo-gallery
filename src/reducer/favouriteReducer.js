export function favouriteReducer(state, action) {
  switch (action.type) {

    case "TOGGLE_FAV": {
      const photoId = action.payload;
      const alreadyFav = state.includes(photoId);

      if (alreadyFav) {
        return state.filter((id) => id !== photoId);
      } else {
        
        return [...state, photoId];
      }
    }

    default:
      return state;
  }
}