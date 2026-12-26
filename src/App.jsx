import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Demos from "./pages/Demos";
import Work from "./pages/Work";
import Card from "./pages/Card";
import Enquiry from "./pages/Enquiry";

const routes = {
  "#/": Home,
  "#/services": Services,
  "#/demos": Demos,
  "#/work": Work,
  "#/card": Card,
  "#/enquiry": Enquiry,
};

export default function App() {
  const [route, setRoute] = useState(window.location.hash || "#/");

  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash || "#/");
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const Page = routes[route] || Home;

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-blue-500 selection:text-white font-sans overflow-x-hidden">
      <Navbar />
      <main className="min-h-[80vh]">
        <Page />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
