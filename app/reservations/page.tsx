import { getRestaurants } from "@/lib/firestoreRestaurants";
import ReservationsForm from "@/components/ReservationsForm";

export const dynamic = "force-dynamic";

export default async function ReservationsPage() {
  const restaurants = await getRestaurants();

  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <h1 className="font-display text-4xl font-bold text-mez-dark">Reservations</h1>
      <p className="mt-2 text-[#6E6A60]">
        Book a table — saved to Firebase Firestore (same project as the mobile app).
      </p>
      <ReservationsForm restaurants={restaurants} />
    </div>
  );
}
