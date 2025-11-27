// app/page.tsx
import UploadForm from "./components/UploadForm";
import ReportView from "./components/ReportView";

export default function Home() {
  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Mastra RAG App</h1>
      <UploadForm />
      <ReportView />
    </main>
  );
}
