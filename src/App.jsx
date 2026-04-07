import { Routes, Route } from "react-router-dom";

import Landing from "./Pages/Landing";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      {/* <Route path="/about" element={<About />} /> */}
    </Routes>
  );
}

export default App;
