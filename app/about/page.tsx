import { Bot, Layout, Smartphone } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold text-mez-dark">About Mez</h1>
      <p className="mt-4 text-lg text-[#4F4B43] leading-relaxed">
        Mez is a restaurant table booking platform originally built as a React Native
        mobile app and transformed into this AI-driven website for the Artificial
        Intelligence course project.
      </p>

      <div className="mt-10 space-y-6">
        <div className="rounded-2xl border border-mez-border bg-white p-6">
          <Smartphone className="text-mez-accent" />
          <h2 className="mt-3 font-semibold text-mez-dark">Mobile to web</h2>
          <p className="mt-2 text-sm text-[#6E6A60]">
            The same brand, categories (Fine Dining, Rooftop Terrace, New Opening),
            and table availability logic power both experiences.
          </p>
        </div>
        <div className="rounded-2xl border border-mez-border bg-white p-6">
          <Bot className="text-mez-accent" />
          <h2 className="mt-3 font-semibold text-mez-dark">RAG chatbot</h2>
          <p className="mt-2 text-sm text-[#6E6A60]">
            FastAPI + OpenAI + Qdrant + Neon Postgres answer questions about venues,
            hours, and booking—with a floating chat widget on every page.
          </p>
        </div>
        <div className="rounded-2xl border border-mez-border bg-white p-6">
          <Layout className="text-mez-accent" />
          <h2 className="mt-3 font-semibold text-mez-dark">Spec-Kit Plus</h2>
          <p className="mt-2 text-sm text-[#6E6A60]">
            Development was planned using `.spec/constitution.md`, `plan.md`, and
            task files in `.spec/tasks/` per course requirements.
          </p>
        </div>
      </div>

      <p className="mt-10 text-sm text-[#6E6A60]">
        Instructor: Ma&apos;am Mahnoor · AI Driven Website Development · May 2026
      </p>
    </div>
  );
}
