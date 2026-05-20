import { Switch, Route, Router as WouterRouter } from "wouter";
import { useEffect } from "react";
import { useLocation } from "wouter";
import Home from "@/pages/Home";
import Classes from "@/pages/Classes";
import Trainers from "@/pages/Trainers";
import Contact from "@/pages/Contact";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location]);
  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/classes" component={Classes} />
        <Route path="/trainers" component={Trainers} />
        <Route path="/contact" component={Contact} />
        <Route>
          <Home />
        </Route>
      </Switch>
      <WhatsAppButton />
    </>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
  );
}

export default App;
