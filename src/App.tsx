import React from "react";
import Home from "./pages/Home"; // Import the Home page component
import "./App.css"; // Import global styles

const App: React.FC = () => {
  return (
    <div className="App">
      <Home /> {/* Display the Home page */}
    </div>
  );
};

export default App;
