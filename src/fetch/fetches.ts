export const getEvents = async () => {
  const response = await fetch(
    "https://night-club-api-eksamen.onrender.com/events",
  );
  return await response.json();
};

export const getComments = async () => {
  const response = await fetch(
    "https://night-club-api-eksamen.onrender.com/comments",
  );
  return await response.json();
};

export const getGallery = async () => {
  const response = await fetch(
    "https://night-club-api-eksamen.onrender.com/gallery",
  );
  return await response.json();
};
