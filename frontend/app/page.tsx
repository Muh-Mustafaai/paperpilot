import Navbar from "@/components/Navbar";
export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-8 pt-32 pb-24 text-center">
        
        <p className="text-sm font-medium text-gray-500 mb-6">
          AI-powered research workspace
        </p>

        <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
          Understand research.
          <br />
          Learn smarter.
        </h2>

        <p className="mt-8 text-lg text-gray-600 max-w-2xl mx-auto">
          PaperPilot helps students read, understand, and study
          academic papers using artificial intelligence.
        </p>

        <a
          href="/upload"
          className="inline-block mt-10 px-7 py-3 rounded-full bg-black text-white font-medium hover:bg-gray-800 transition"
          >
          Upload a Paper
        </a>

      </section>


      {/* Features */}
      <section
        id="features"
        className="max-w-5xl mx-auto px-8 py-20 border-t"
      >
        <h3 className="text-3xl font-bold text-center mb-12">
          Everything you need to understand a paper
        </h3>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="border rounded-2xl p-6">
            <h4 className="font-semibold text-lg">
              AI Summary
            </h4>

            <p className="mt-3 text-gray-600">
              Quickly understand the main ideas and contributions
              of a research paper.
            </p>
          </div>


          <div className="border rounded-2xl p-6">
            <h4 className="font-semibold text-lg">
              Ask Questions
            </h4>

            <p className="mt-3 text-gray-600">
              Ask questions about the paper and get answers
              grounded in its content.
            </p>
          </div>


          <div className="border rounded-2xl p-6">
            <h4 className="font-semibold text-lg">
              Learn & Review
            </h4>

            <p className="mt-3 text-gray-600">
              Turn research papers into flashcards and quizzes
              to reinforce what you learned.
            </p>
          </div>

        </div>
      </section>


      {/* Footer */}
      <footer className="border-t py-8 text-center text-sm text-gray-500">
        © 2026 PaperPilot. Built for curious minds.
      </footer>

    </main>
  );
}