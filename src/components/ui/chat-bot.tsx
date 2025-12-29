import { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, User, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "bot" | "user";
  content: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    role: "bot",
    content: "Namaste! Welcome to ELCON ELEVATOR PVT. LTD. How can I assist you today?"
  }
];

const BOT_RESPONSES: Record<string, string> = {
  "default": "I've noted your interest. Would you like to speak with our sales team directly? You can call us at +91 84477 84401.",
  "price": "Elevator pricing depends on the number of floors, capacity, and model. For a detailed quote, please use our 'Get a Quote' form or call us at +91 84477 84401.",
  "quote": "Elevator pricing depends on the number of floors, capacity, and model. For a detailed quote, please use our 'Get a Quote' form or call us at +91 84477 84401.",
  "maintenance": "We offer 24/7 maintenance and AMC services. Would you like to book a service visit or learn about our AMC plans?",
  "amc": "Our AMC services ensure minimum downtime and maximum safety. We provide both Comprehensive and Non-Comprehensive contracts.",
  "location": "Our headquarters is in Jamshedpur, Jharkhand, but we serve clients across Odisha, Bihar, and West Bengal.",
  "products": "We offer Passenger Lifts, Hospital Lifts, Goods Elevators, Capsule Lifts, and Home Lifts. Which one are you interested in?",
  "hi": "Hello! How can ELCON help you with your elevator needs today?",
  "hello": "Hello! How can ELCON help you with your elevator needs today?",
  "contact": "You can reach us at +91 84477 84401 or email us at elconelevatorinfo@gmail.com. We are available 7 days a week.",
};

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot thinking
    setTimeout(() => {
      let response = BOT_RESPONSES.default;
      const lowerMsg = userMessage.toLowerCase();

      if (lowerMsg.includes("price") || lowerMsg.includes("cost") || lowerMsg.includes("quote")) {
        response = BOT_RESPONSES.price;
      } else if (lowerMsg.includes("maintenance") || lowerMsg.includes("service") || lowerMsg.includes("repair")) {
        response = BOT_RESPONSES.maintenance;
      } else if (lowerMsg.includes("amc")) {
        response = BOT_RESPONSES.amc;
      } else if (lowerMsg.includes("where") || lowerMsg.includes("location") || lowerMsg.includes("address")) {
        response = BOT_RESPONSES.location;
      } else if (lowerMsg.includes("product") || lowerMsg.includes("type") || lowerMsg.includes("lift")) {
        response = BOT_RESPONSES.products;
      } else if (lowerMsg.includes("hi") || lowerMsg.includes("hello")) {
        response = BOT_RESPONSES.hi;
      } else if (lowerMsg.includes("contact") || lowerMsg.includes("call") || lowerMsg.includes("number")) {
        response = BOT_RESPONSES.contact;
      }

      setMessages(prev => [...prev, { role: "bot", content: response }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="mb-4 w-[350px] sm:w-[400px]"
          >
            <Card className="shadow-2xl border-primary/20 overflow-hidden">
              <CardHeader className="bg-primary text-white p-4 flex flex-row items-center justify-between space-y-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-heading uppercase tracking-tight">ELCON Assistant</CardTitle>
                    <p className="text-xs text-white/70">Online | Fast Support</p>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </Button>
              </CardHeader>
              <CardContent className="p-0 bg-gray-50">
                <ScrollArea className="h-[400px] p-4" viewportRef={scrollRef}>
                  <div className="space-y-4">
                    {messages.map((msg, i) => (
                      <div 
                        key={i} 
                        className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div className={`flex gap-2 max-w-[85%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                            msg.role === "user" ? "bg-accent text-primary" : "bg-primary text-white"
                          }`}>
                            {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                          </div>
                          <div className={`p-3 rounded-2xl text-sm ${
                            msg.role === "user" 
                              ? "bg-primary text-white rounded-tr-none" 
                              : "bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none"
                          }`}>
                            {msg.content}
                          </div>
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="flex gap-2 max-w-[85%]">
                          <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                            <Bot className="w-4 h-4" />
                          </div>
                          <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-gray-100">
                            <div className="flex gap-1">
                              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                              <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
              <CardFooter className="p-4 bg-white border-t">
                <form 
                  onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                  className="flex w-full gap-2"
                >
                  <Input 
                    placeholder="Type your message..." 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="flex-1 focus-visible:ring-primary"
                  />
                  <Button type="submit" size="icon" className="shrink-0 bg-primary hover:bg-primary/90">
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </CardFooter>
              <div className="bg-gray-100 p-2 text-[10px] text-center text-gray-400 uppercase tracking-widest border-t">
                Emergency? Call <a href="tel:+918447784401" className="text-accent font-bold">+91 84477 84401</a>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        size="lg"
        onClick={() => setIsOpen(!isOpen)}
        className={`rounded-full w-14 h-14 shadow-xl transition-all duration-300 ${
          isOpen ? "bg-accent text-primary rotate-90" : "bg-primary text-white hover:scale-110"
        }`}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </Button>
    </div>
  );
}
