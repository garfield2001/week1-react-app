import TechCard from "./components/TechCard";
import "./App.css";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="container">
      <h1>Web technologies I am learning</h1>
      <TechCard
        name="React"
        category="UI library"
        description="Builds user interfaces from reusable components."
      />
      <TechCard
        name="Vite"
        category="Build tool"
        description="Runs a fast dev server and bundles the app for production."
      />
      <TechCard
        name="Vercel"
        category="Hosting"
        description="Builds the app from GitHub and serves it from a global CDN."
      />

      <TechCard
        name="Next.js"
        category="React Framework"
        description="A React framework that supports server-side rendering, static site generation, routing, and full-stack web development."
      />

      <Footer name="Basiren Abdurajik" />
    </main>
  );
}

export default App;
