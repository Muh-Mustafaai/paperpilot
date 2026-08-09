"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0];

    if (selectedFile) {
      setFile(selectedFile);
    }
  }

  return (
    <main className="min-h-screen bg-white text-black">
      <Navbar />

      <section className="max-w-4xl mx-auto px-8 py-24">
        <div className="text-center">
          <p className="text-sm font-medium text-gray-500">
            PaperPilot
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight">
            Upload your research paper
          </h1>

          <p className="mt-4 text-gray-600">
            Upload a PDF and let PaperPilot help you understand it.
          </p>
        </div>

        <div className="mt-12 border-2 border-dashed border-gray-300 rounded-3xl p-16 text-center">

          <div className="text-5xl mb-6">
            📄
          </div>

          {!file ? (
            <>
              <h2 className="text-xl font-semibold">
                Choose your research paper
              </h2>

              <p className="mt-3 text-gray-500">
                Select a PDF from your computer
              </p>

              <div className="mt-8">
                <label className="inline-block px-6 py-3 bg-black text-white rounded-full cursor-pointer hover:bg-gray-800 transition">
                  Choose PDF

                  <input
                    type="file"
                    accept=".pdf"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </label>
              </div>
            </>
          ) : (
            <>
              <h2 className="text-xl font-semibold">
                ✓ Paper selected
              </h2>

              <p className="mt-4 font-medium">
                {file.name}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>

              <button className="mt-8 px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition">
                Analyze Paper
              </button>
            </>
          )}

          <p className="mt-6 text-xs text-gray-400">
            PDF files only · Maximum 20MB
          </p>

        </div>
      </section>
    </main>
  );
}