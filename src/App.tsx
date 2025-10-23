import React, { useEffect, useState, useRef, useCallback } from "react";
import getMessages from "./actions/getMessages";
import postMessage from "./actions/postMessage";
import { Message as MessageType } from "./types/Message";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMessage, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { Input } from "./components/Input";
import { Message } from "./components/Message";
import { generateUID } from "./utils/GenerateUID";
import { FilterDataById } from "./utils/FilterData";

const POLLING_INTERVAL = 2000;
const LIMIT = 20;

export default function ChatApp() {
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [username, setUsername] = useState<string>("");
  const [newMessage, setNewMessage] = useState<string>("");
  const [uid, setUid] = useState<string>("");
  const [offset, setOffset] = useState<number>(0);

  const chatBoxRef = useRef<HTMLDivElement>(null);
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isFetchingOlder = useRef(false);

  // Append messages helper
  const appendNewMessages = (data: MessageType[]) => {
    setMessages((prev) => {
      const newOnes = FilterDataById<MessageType>(prev, data);
      return [...prev, ...newOnes].sort((a, b) => a.id - b.id);
    });
  };

  // Generating or Retrieving UID, runs only once
  useEffect(() => {
    let existingUid = localStorage.getItem("chat_uid");
    if (!existingUid) {
      existingUid = generateUID();
      localStorage.setItem("chat_uid", existingUid);
    }
    setUid(existingUid);
  }, []);

  // Message polling runs every 2 seconds
  useEffect(() => {
    const fetchNewMessages = async () => {
      try {
        const data = await getMessages({ offset: 0, limit: LIMIT });
        if (!Array.isArray(data)) return;

        appendNewMessages(data);
      } catch (err) {
        console.error("Polling error:", err);
      }
    };

    const startPollingMessages = () => {
      fetchNewMessages();
      pollingRef.current = setInterval(fetchNewMessages, POLLING_INTERVAL);
    };

    const stopPollingMessages = () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
    };

    startPollingMessages();
    return stopPollingMessages;
  }, []);

  // Older message loading, triggered on scroll
  const loadOlderMessages = useCallback(async () => {
    if (isFetchingOlder.current) return; // we ensure only one fetch runs at a time
    isFetchingOlder.current = true;

    try {
      const data = await getMessages({ offset: offset + LIMIT, limit: LIMIT });
      if (!data || data.length === 0) return;

      const chatBox = chatBoxRef.current;
      if (chatBox) {
        const oldScrollHeight = chatBox.scrollHeight;
        const oldScrollTop = chatBox.scrollTop;

        setMessages((prev) => {
          const newOnes = FilterDataById<MessageType>(prev, data);
          return [...newOnes.reverse(), ...prev];
        });

        // requesting animation frame to ensure DOM updates; independet of React render cycle
        requestAnimationFrame(() => {
          const newScrollHeight = chatBox.scrollHeight;
          chatBox.scrollTop =
            newScrollHeight - (oldScrollHeight - oldScrollTop);
        });
      }

      setOffset((prev) => prev + LIMIT);
    } catch (err) {
      console.error("Error loading older messages:", err);
    } finally {
      isFetchingOlder.current = false;
    }
  }, [offset]);

  // Scroll listener for loading older messages
  useEffect(() => {
    const chatBox = chatBoxRef.current;
    if (!chatBox) return;

    const handleScroll = () => {
      if (chatBox.scrollTop === 0) loadOlderMessages();
    };

    chatBox.addEventListener("scroll", handleScroll);
    return () => chatBox.removeEventListener("scroll", handleScroll);
  }, [loadOlderMessages]);

  // Send handling, triggers on form sumbit
  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !uid) return;

    try {
      await postMessage({
        username: username || "Anon", // def name
        message: newMessage,
        uid,
      });
      setNewMessage("");
    } catch (err) {
      console.error("Sending error:", err);
    }
  };

  // Rendered Messages
  const renderedMessages = messages.map((msg) => (
    <Message key={msg.id} localUid={uid} {...msg} />
  ));

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-[#f2f2f2ff] p-4"
      style={{
        backgroundSize: "130px 130px",
        backgroundImage: "url(/apps/message_board/web/grid.svg)",
      }}
    >
      <div className="w-full max-w-full md:max-w-lg bg-white shadow-lg rounded-xl flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-300">
          <h1 className="text-xl font-semibold text-center mb-2">
            <FontAwesomeIcon icon={faMessage} /> Shoutbox
          </h1>
          <Input
            placeholder="Vaše jméno..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        {/* Chat Box */}
        <div
          ref={chatBoxRef}
          className="overflow-y-auto p-4 space-y-2 h-[500px] max-h-[500px]"
        >
          {renderedMessages}
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSend}
          className="p-4 border-t border-gray-300 flex space-x-2 items-center"
        >
          <Input
            placeholder="Napište zprávu..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white p-2 mt-2 rounded-md px-4"
          >
            <FontAwesomeIcon icon={faPaperPlane} />
          </button>
        </form>
      </div>
    </div>
  );
}
