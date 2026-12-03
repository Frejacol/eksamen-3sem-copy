export const getEvents = await fetch(
  "https://night-club-api-eksamen.onrender.com/events",
  {
    method: "GET",
  },
);

export const getComments = await fetch(
  "https://night-club-api-eksamen.onrender.com/comments",
);

export const getGallery = await fetch(
  "https://night-club-api-eksamen.onrender.com/gallery",
  {
    method: "GET",
  },
);
