export const getEvents = async () => {
  try {
    const response = await fetch("https://night-club-api-eksamen.onrender.com/events");
    if (!response.ok) {
      throw new Error("Event data not found");
    }
    const events = await response.json();
    return { events, error: false };
  } catch (error) {
    console.error("Error fetching events data:", error);
    return { events: [], error: true };
  }
};

export const getComments = async () => {
  try {
    const response = await fetch("https://night-club-api-eksamen.onrender.com/comments");
    if (!response.ok) {
      throw new Error("Comments data not found");
    }
    const comments = await response.json();
    return { comments, error: false };
  } catch (error) {
    console.error("Error fetching comments data:", error);
    return { comments: [], error: true };
  }
};

export const getGallery = async () => {
  try {
    const response = await fetch("https://night-club-api-eksamen.onrender.com/gallery");
    if (!response.ok) {
      throw new Error("Gallery data not found");
    }
    const gallery = await response.json();
    return { gallery, error: false };
  } catch (error) {
    console.error("Error fetching gallery data:", error);
    return { gallery: [], error: true };
  }
};
