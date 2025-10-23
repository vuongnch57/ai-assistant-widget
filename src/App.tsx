import { ChatWidget } from "./components/ChatWidget";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen">
      <h1 className="text-center pt-6 text-xl font-semibold">
        🧠 AI Assistant Widget Demo
      </h1>
      <p className="text-center text-gray-500">
        Click the chat icon at the bottom right to open the assistant
      </p>

      {/* Chat widget floating in bottom-right corner */}
      <ChatWidget />
    </div>
  );
}

export default App;
