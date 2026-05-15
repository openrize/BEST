import { AnimatePresence, motion } from "framer-motion";
import { RouterProvider, useRouter } from "./router";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { AuroraBackground } from "./components/Background";
import { ScrollProgress, CursorGlow, IntroOverlay } from "./components/PageChrome";
import { HomePage } from "./pages/Home";
import { OurStoryPage } from "./pages/OurStory";
import { InsightsPage } from "./pages/Insights";
import { NewsPage } from "./pages/News";
import { ContactPage } from "./pages/Contact";
import { ProductPage } from "./pages/Product";

function Routes() {
  const { path } = useRouter();

  let page: React.ReactNode = null;
  let key = path;

  if (path === "/" || path === "") {
    page = <HomePage />;
    key = "home";
  } else if (path === "/our-story") {
    page = <OurStoryPage />;
  } else if (path === "/insights" || path.startsWith("/insights/")) {
    page = <InsightsPage />;
    key = path.startsWith("/insights/") ? path : "/insights";
  } else if (path === "/news") {
    page = <NewsPage />;
  } else if (path === "/contact") {
    page = <ContactPage />;
  } else if (path.startsWith("/products/")) {
    const slug = path.replace("/products/", "");
    page = <ProductPage slug={slug} />;
  } else {
    page = <HomePage />;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={key}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        {page}
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <div className="relative min-h-screen">
        <AuroraBackground />
        <CursorGlow />
        <ScrollProgress />
        <IntroOverlay />
        <Navigation />
        <Routes />
        <Footer />
      </div>
    </RouterProvider>
  );
}
