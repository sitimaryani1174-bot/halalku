import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import DashboardManager from "./pages/DashboardManager";
import DashboardPendamping from "./pages/DashboardPendamping";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/manager"
          element={<DashboardManager />}
        />

        <Route
          path="/pendamping"
          element={<DashboardPendamping />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;