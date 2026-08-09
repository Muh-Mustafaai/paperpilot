export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold">
        PaperPilot
      </h1>

      <div className="flex gap-8 text-sm">
        <a href="/#features" className="hover:text-gray-500">
          Features
        </a>

        <a href="/#about" className="hover:text-gray-500">
          About
        </a>
      </div>
    </nav>
  );
}