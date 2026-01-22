import { useState } from "react";

const quickMessages = [
  "Are you willing to swap?",
  "Which product would you prefer?",
  "What date and time works for you?"
];

export default function ChatBox() {
  const [messages, setMessages] = useState([]);

  const sendMessage = (text) => {
    setMessages([...messages, { text, sender: "me" }]);
  };

  return (
    <div className="border rounded-xl p-4 bg-white shadow-md max-w-xl">

      <div className="h-64 overflow-y-auto mb-4 space-y-2">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-2 rounded-lg w-fit ${
              m.sender === "me"
                ? "bg-emerald-500 text-white ml-auto"
                : "bg-gray-200"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        {quickMessages.map((msg, i) => (
          <button
            key={i}
            onClick={() => sendMessage(msg)}
            className="border px-3 py-1 rounded-lg hover:bg-emerald-100 text-sm"
          >
            {msg}
          </button>
        ))}
      </div>

      <input
        placeholder="Type your message..."
        className="border p-2 w-full rounded-lg"
      />
    </div>
  );
}
