import { useState } from "react";
import { Send, Bot, User } from "lucide-react";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: string;
}

const suggestedQueries = [
  "Show my timetable",
  "Check my attendance",
  "What's my performance?",
  "Upcoming exams",
];

const botResponses: Record<string, string> = {
  "show my timetable":
    "Here's your timetable for today:\n9:00 AM - Data Structures (Lab-A)\n11:00 AM - DBMS (Room-12)\n2:00 PM - Web Development (Lab-C)",
  "check my attendance":
    "Your current attendance rate is 92.5%. You've attended 37 out of 40 classes. Great job!",
  "what's my performance":
    "Your overall performance is excellent! Current GPA: 8.5/10. You're in the top 15% of your class.",
  "upcoming exams":
    "You have 2 upcoming exams:\n1. Data Structures Mid-Term - April 15, 2026\n2. DBMS End-Term - May 10, 2026",
};

export function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your SmartCampus AI assistant. How can I help you today?",
      sender: "bot",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);

    setTimeout(() => {
      const lowerInput = input.toLowerCase();
      let botResponse =
        botResponses[lowerInput] ||
        "I understand you're asking about " +
          input +
          ". Let me help you with that. For more specific information, please contact the administration.";

      const botMessage: Message = {
        id: messages.length + 2,
        text: botResponse,
        sender: "bot",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, botMessage]);
    }, 1000);

    setInput("");
  };

  const handleSuggestion = (query: string) => {
    setInput(query);
  };

  return (
    <div className="space-y-6 h-[calc(100vh-12rem)]">
      <div>
        <h1 className="text-3xl font-bold text-foreground">AI Chatbot</h1>
        <p className="text-muted-foreground mt-1">
          Get instant answers to your campus queries
        </p>
      </div>

      <Card padding={false} className="flex flex-col h-full">
        {/* Chat Header */}
        <div className="p-4 border-b border-border flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">SmartCampus AI</h3>
            <p className="text-xs text-[#10B981]">Online</p>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.sender === "user" ? "flex-row-reverse" : ""
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.sender === "user"
                    ? "bg-primary"
                    : "bg-gradient-to-br from-primary to-accent"
                }`}
              >
                {message.sender === "user" ? (
                  <User className="w-5 h-5 text-white" />
                ) : (
                  <Bot className="w-5 h-5 text-white" />
                )}
              </div>
              <div
                className={`flex flex-col max-w-[70%] ${
                  message.sender === "user" ? "items-end" : ""
                }`}
              >
                <div
                  className={`px-4 py-3 rounded-2xl ${
                    message.sender === "user"
                      ? "bg-primary text-white"
                      : "bg-muted text-foreground"
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                </div>
                <span className="text-xs text-muted-foreground mt-1 px-2">
                  {message.timestamp}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Suggested Queries */}
        <div className="px-6 py-3 border-t border-border">
          <div className="flex flex-wrap gap-2">
            {suggestedQueries.map((query) => (
              <button
                key={query}
                onClick={() => handleSuggestion(query)}
                className="px-3 py-1.5 bg-muted hover:bg-accent text-sm text-muted-foreground hover:text-foreground rounded-full transition-colors"
              >
                {query}
              </button>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              className="flex-1 px-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
            />
            <Button
              variant="primary"
              icon={<Send className="w-4 h-4" />}
              onClick={handleSend}
            >
              Send
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
