"use server";
import { revalidatePath } from "next/cache";
import {
  contactSchema,
  reserveTableSchema,
  commentSchema,
} from "@/schema/formSchema";
import { email } from "zod";
import type { NightclubEventType } from "@/types/types";

export const createReservation = async (data: unknown) => {
  const result = reserveTableSchema.safeParse(data);
  if (!result.success) {
    return { success: false, message: "Invalid information" };
  }

  const { tablenumber, guests, ...reservation } = result.data;

  const getEvent = await fetch(
    `https://night-club-api-eksamen.onrender.com/events/${reservation.eventId}`,
  );
  if (!getEvent.ok) {
    return { success: false, message: "Event not found" };
  }
  const event: NightclubEventType = await getEvent.json();
  const date = event.doorsOpen;

  const postReservation = await fetch(
    "https://night-club-api-eksamen.onrender.com/reservations",
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...reservation,
        table: String(tablenumber),
        guests: String(guests),
        date,
      }),
    },
  );
  if (!postReservation.ok) {
    return { success: false, message: "Something went wrong, try again" };
  }

  revalidatePath("/book-table");
  return { success: true, message: "Table booked!" };
};

// Contact Us - Post

export const sendContactInfo = async (data: unknown) => {
  const result = contactSchema.safeParse(data);

  if (!result.success) {
    return { success: false, message: "invaldd informations" };
  }

  const date = new Date().toISOString();

  const postContact = await fetch(
    "https://night-club-api-eksamen.onrender.com/contact_messages",
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...result.data, date }),
    },
  );

  if (!postContact.ok) {
    return { success: false, message: "Something went wrong, try again" };
  }

  return { success: true, message: "Message sent!" };
};


// Comment - post

export const sendCommentInfo = async (data: unknown, eventId: number) => {
  const result = commentSchema.safeParse(data);

  if (!result.success) {
    return { success: false, message: "Invalid information" };
  }

  const date = new Date().toISOString();

  const postComment = await fetch(
    "https://night-club-api-eksamen.onrender.com/comments",
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...result.data, eventId, date }),
    },
  );

  if (!postComment.ok) {
    return { success: false, message: "Something went wrong, try again" };
  }

  return { success: true, message: "Message sent!" };
export const newsletterSubscription = async (data: { email: string }) => {
  const postSubscription = await fetch("https://night-club-api-eksamen.onrender.com/newsletters", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: data.email }),
  });

  if (postSubscription.status === 201) {
    return { success: true, message: "Thank you for subscribing!" };
  }

  if (postSubscription.status === 409) {
    return { success: false, message: "You are already subscribed!" };
  }

  return { success: false, message: "Something went wrong, try again" };
};
