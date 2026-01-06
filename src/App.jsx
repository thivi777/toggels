import { useState } from "react";
import "./App.css";

function App() {
  const [showContent, setShowContent] = useState(false);

  const handleToggle = () => setShowContent(!showContent);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Toggle Content App</h1>

      <button
        onClick={handleToggle}
        className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition mb-6"
      >
        Toggle Content
      </button>

      {/* Conditional Rendering */}
      {showContent ? (
        <div className="p-6 bg-gray-200 rounded shadow-md max-w-md text-center text-gray-700">
          <h2 className="text-2xl font-semibold mb-2">Hello, I am the content!</h2>
          <p>
            This content is visible because the button has been toggled. Click the button again to hide me.
          </p>
        </div>
      ) : (
        <p className="text-gray-500">Click the button to show the content.</p>
      )}
    </div>
  );
}

export default App;
