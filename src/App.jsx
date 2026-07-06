import "./App.css";

import Courses from "./pages/Courses";
import Instructors from "./pages/Instructors";
import Testimonials from "./pages/Testimonials";
import Workshops from "./pages/Workshops";

function App() {
  return (
    <div className="container">
      <Courses />
      <Instructors />
      <Testimonials />
      <Workshops />
    </div>
  );
}

export default App;