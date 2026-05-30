import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

export type BookingInput = {
  email: string;
  guests: number;
  date: string;
  restaurantName: string;
  restaurantSlug: string;
  source?: string;
};

export async function createBooking(input: BookingInput) {
  return addDoc(collection(db, "bookings"), {
    email: input.email,
    guests: input.guests,
    date: input.date,
    restaurant: input.restaurantName,
    restaurantSlug: input.restaurantSlug,
    createdAt: serverTimestamp(),
    source: input.source ?? "mez-web",
  });
}
