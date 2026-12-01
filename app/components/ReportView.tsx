// "use client";
// import { useState } from "react";

// export default function ReportView() {
//   const [query, setQuery] = useState("");
//   const [results, setResults] = useState<any[]>([]);
//   const [status, setStatus] = useState("");

//   const handleSearch = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!query.trim()) return;

//     try {
//       setStatus("Searching...");
//       setResults([]);
//       const res = await fetch(
//         `http://localhost:3005/search?query=${encodeURIComponent(query)}`
//       );
    
//       if (!res.ok) throw new Error("Search failed");
//       const data = await res.json();
//       if (data.results && data.results.length > 0) {
//         setResults(data.results);
//         setStatus("");
//       } else {
//         setStatus("No results found");
//       }
//     } catch (err) {
//       console.error(err);
//       setStatus("Error fetching results");
//     }
//   };

//   return (
//     <div className="p-4 border rounded-md mt-6">
//       <form onSubmit={handleSearch} className="flex gap-2 mb-4">
//         <input
//           type="text"
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           placeholder="Ask a question..."
//           className="flex-1 border p-2"
//         />
//         <button
//           type="submit"
//           className="px-4 py-2 bg-green-600 text-white rounded-md"
//         >
//           Search
//         </button>
//       </form>

//       {status && <p>{status}</p>}

//       {results.length > 0 && (
//         <div className="space-y-4">
//           {results.map((r, i) => (
//             <div
//               key={i}
//               className="p-4 border rounded-md bg-black-50 shadow-sm"
//             >
//               <p className="font-semibold">Answer:</p>
//               <p>{r.text.trim()}</p>
//               <p className="text-sm text-gray-500 mt-2">
//                 <strong>Source:</strong> {r.metadata?.source} |{" "}
//                 <strong>Score:</strong> {r.score?.toFixed(4)}
//               </p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

"use client";
import { useState } from "react";
import { API_BASE_URL } from "../lib/api";

export default function ReportView() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [status, setStatus] = useState("");
  const [mode, setMode] = useState<"search" | "answer">("answer"); // toggle mode

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      setStatus("Searching...");
      setResults([]);

      const endpoint = mode === "search" ? "search" : "answer";
      const res = await fetch(
        `${API_BASE_URL}/${endpoint}?query=${encodeURIComponent(query)}`
      );

      if (!res.ok) throw new Error("Request failed");

      const data = await res.json();

      if (mode === "search") {
        if (data.results && data.results.length > 0) {
          setResults(data.results);
          setStatus("");
        } else {
          setStatus("No results found");
        }
      } else {
        if (data.answer) {
          setResults([{ text: data.answer, metadata: {}, score: 1 }]);
          setStatus("");
        } else {
          setStatus("No answer found");
        }
      }
    } catch (err) {
      console.error(err);
      setStatus("Error fetching results");
    }
  };

  return (
    <div className="p-4 border rounded-md mt-6">
      <form onSubmit={handleSearch} className="flex gap-2 mb-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask a question..."
          className="flex-1 border p-2"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-green-600 text-white rounded-md"
        >
          {mode === "search" ? "Search Chunks" : "Get Answer"}
        </button>
      </form>

      {/* Mode toggle */}
      <div className="mb-4">
        <label className="mr-4">
          <input
            type="radio"
            checked={mode === "answer"}
            onChange={() => setMode("answer")}
            className="mr-1"
          />
          Precise Answer
        </label>
        <label>
          <input
            type="radio"
            checked={mode === "search"}
            onChange={() => setMode("search")}
            className="mr-1"
          />
          Show Chunks
        </label>
      </div>

      {status && <p>{status}</p>}

      {results.length > 0 && (
        <div className="space-y-4">
          {results.map((r, i) => (
            <div
              key={i}
              className="p-4 border rounded-md bg-black-50 shadow-sm"
            >
              <p className="font-semibold">Answer:</p>
              <p>{r.text.trim()}</p>
              {mode === "search" && r.metadata && (
                <p className="text-sm text-gray-500 mt-2">
                  <strong>Source:</strong> {r.filename || "N/A"} |{" "}
                  <strong>Score:</strong> {r.score?.toFixed(4)}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
