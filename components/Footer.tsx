import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-mez-border bg-mez-dark text-[#CFE6DC]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold text-white">Mez</p>
          <p className="mt-2 text-sm">Book your perfect table — web & mobile.</p>
        </div>
        <div>
          <p className="font-semibold text-white">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/restaurants" className="hover:text-white">
                Restaurants
              </Link>
            </li>
            <li>
              <Link href="/reservations" className="hover:text-white">
                Reservations
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                About
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Project</p>
          <p className="mt-3 text-sm">
            AI Driven Website Development — Next.js, RAG chatbot, Spec-Kit Plus.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs">
        © 2026 Mez. All rights reserved.
      </div>
    </footer>
  );
}
