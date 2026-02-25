import Routes from './routes';
import { useState, useEffect } from "react";
import IntroCapsule from "./components/IntroCapsule";

export default function App() {

  const [showIntro, setShowIntro] = useState(false);

  // check if user is visiting first time
  useEffect(() => {
    const visited = localStorage.getItem("medconnect_visited");

    if (!visited) {
      setShowIntro(true);
    }
  }, []);

  // show capsule animation first
  if (showIntro) {
    return <IntroCapsule onFinish={() => setShowIntro(false)} />;
  }

  // normal app after animation
  return <Routes />;
}