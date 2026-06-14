import { Suspense, lazy } from "react";

// Lazy load Resume component
const Resume = lazy(() => import("./components/Resume"));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <h1>Kanchan Labana Portfolio</h1>
      <Resume />
    </Suspense>
  );
}

export default App;
