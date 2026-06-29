import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  MdSearch,
  MdEdit,
  MdVideocam,
  MdCall,
  MdMoreVert,
  MdAttachFile,
  MdInsertEmoticon,
  MdSend,
  MdPeople,
  MdArrowForward,
} from "react-icons/md";
import Sidebar from "./Sidebar";
import Header from "./Header";

const BASE_URL = import.meta.env.VITE_API_URL;

const MyMentorships = () => {
  const userId = localStorage.getItem("userId");

  let date = new Date(Date.now());
  const curr_year = date.getFullYear();
  const obj = {
    1: "1st Year",
    2: "2nd Year",
    3: "3rd Year",
    4: "Final Year",
  };

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [alumni, setAlumni] = useState({});
  const [activeFilter, setActiveFilter] = useState("Mentorship");
  const [messages, setMessages] = useState([{}]);
  const [inputMessage, setInputMessage] = useState("");
  const [recievers, setReceivers] = useState([{}]); // Here, receivers are students or juniors;
  const [student, setStudent] = useState({}); // This is the student currently talking with
  const [conversationId, setConversationId] = useState();
  const [refresh, setRefresh] = useState(false); // for fetching messages every interval of 4 sec

  // Mobile UI view state: true = show list view, false = show active message list
  const [showListViewOnMobile, setShowListViewOnMobile] = useState(true);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const res = await axios.post(`${BASE_URL}/chat/message`, {
      conversationId,
      userId: alumni._id,
      text: inputMessage,
    });
    setRefresh(!refresh);
    setInputMessage("");
  };

  useEffect(() => {
    const getAlumni = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/profile/${userId}`);
        setAlumni(res.data);
      } catch (err) {
        console.log("Error during fetching alumni profile: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };
    getAlumni();

    const getAllConversations = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/chat/conversations/${userId}`);
        const student_list = [];
        for (let conv of res.data) {
          let p1 = conv.participants[0],
            p2 = conv.participants[1];
          if (p1._id !== userId) {
            student_list.push(p1);
          } else student_list.push(p2);
        }
        setReceivers(student_list);
      } catch (err) {
        console.log("Error during fetching conversations: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };
    getAllConversations();
  }, []);

  useEffect(() => {
    const getAllMessages = async () => {
      try {
        if (conversationId) {
          const res = await axios.get(
            `${BASE_URL}/chat/messages/${conversationId}`,
          );
          setMessages(res.data);
        }
      } catch (err) {
        console.log("Error during fetching messages: ", err);
        if (err.response && err.response.data) {
          toast.error(err.response.data.message);
        }
      }
    };
    getAllMessages();
  }, [refresh, conversationId]);

  const handleChat = async (id) => {
    try {
      setShowListViewOnMobile(false);
      const res1 = await axios.get(`${BASE_URL}/profile/${id}`);
      setStudent(res1.data);

      const res2 = await axios.get(
        `${BASE_URL}/chat/conversation/${res1.data._id}/${alumni._id}`,
      );
      setConversationId(res2.data._id);

      const res3 = await axios.get(
        `${BASE_URL}/chat/messages/${res2.data._id}`,
      );
      console.log(res3.data);
      setMessages(res3.data);
    } catch (err) {
      console.log("Error during fetching student: ", err);
      if (err.response && err.response.data) {
        toast.error(err.response.data.message);
      }
    }
  };

  //function for fetching messages every 4s
  useEffect(() => {
    if (!conversationId) return;

    const interval = setInterval(() => {
      console.log("fired");
      setRefresh((prev) => !prev);
    }, 4000);

    return () => clearInterval(interval);
  }, [conversationId]);

  //for formatting date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const hasInitiallyScrolled = useRef(false);
  const shouldAutoScroll = useRef(true);
  const chatContainerRef = useRef(null);
  const messagesEndRef = useRef(null);
  //logic for auto scroll when user is near bottom
  const handleScroll = () => {
    const container = chatContainerRef.current;

    shouldAutoScroll.current =
      container.scrollHeight - container.scrollTop - container.clientHeight <
      100;
  };
  // container.scrollHeight = total content height
  // container.scrollTop = how much user has scrolled
  // container.clientHeight = visible height

  useEffect(() => {
    // First time messages load
    const container = chatContainerRef.current;
    if (!container) return;
    if (!hasInitiallyScrolled.current) {
      container.scrollTop = container.scrollHeight;

      hasInitiallyScrolled.current = true;
      return;
    }

    // Later updates
    if (shouldAutoScroll.current) {
      container?.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  return (
    <div className="flex h-screen w-screen bg-slate-50 text-slate-800 font-sans antialiased overflow-hidden selection:bg-indigo-100">
      {/* Global Dashboard Sidebar */}
      <Sidebar isSidebarOpen={isSidebarOpen} />

      {/* MAIN CONTENT WRAPPER */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0 h-full">
        {/* Global Dashboard Header */}
        <Header
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
          alumni={alumni}
        />

        {/* Chat Container */}
        {/* CHAT INTERFACE SPLIT CONTAINER */}
        <div className="flex-1 flex min-w-0 overflow-hidden relative">
          {/* Conversation List Sidebar */}
          <aside
            className={`absolute inset-y-0 left-0 z-10 w-full sm:w-80 md:w-90 border-r border-slate-200/80 bg-white flex flex-col shrink-0 transition-transform duration-300 md:static md:translate-x-0 ${
              showListViewOnMobile ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            {/* Top Header */}
            <div className="p-5 flex justify-between items-center shrink-0">
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                Messages
              </h1>
              <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-xl transition border border-slate-100 flex items-center justify-center">
                <MdEdit className="w-5 h-5" />
              </button>
            </div>

            {/* Search Bar */}
            <div className="px-5 mb-4 shrink-0">
              <div className="relative flex items-center">
                <MdSearch className="w-6 h-6 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  className="w-full pl-12 pr-4 py-2 bg-slate-50 border border-slate-200/60 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition placeholder:text-slate-400"
                />
              </div>
            </div>

            {/*Scroll Container for Conversation List */}
            <div className="flex-1 overflow-y-auto px-2 min-h-0 scrollbar-thin">
              <p className="px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase mb-2">
                Conversations
              </p>
              <div className="space-y-0.5">
                {recievers.map((chat) => (
                  <div
                    key={chat._id}
                    onClick={() => handleChat(chat._id)}
                    className={`flex gap-3 p-3 rounded-2xl cursor-pointer transition  ${chat._id === student._id ? "bg-slate-400" : "hover:bg-slate-200"}`}
                  >
                    <div className="relative shrink-0">
                      <img
                        src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        alt={chat.name}
                        className="w-11 h-11 rounded-full object-cover"
                      />
                      {/* {chat.online && ( */}
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                      {/* )} */}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <h3 className="font-semibold text-sm text-slate-900 truncate">
                          {chat.name}
                        </h3>
                        <span className="text-[11px] text-slate-500 font-medium">
                          {chat.updatedAt
                            ? new Date(chat.updatedAt).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                                hour12: true,
                              })
                            : ""}
                        </span>
                      </div>
                      <p
                        className={`text-xs truncate ${chat.unread > 0 ? "text-slate-900 font-medium" : "text-slate-500"}`}
                      >
                        {chat.lastMessage}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Chat Feed Area */}
          {Object.keys(student).length === 0 && (
            <div className="w-full flex justify-center items-center">
              <p className="text-slate-600 font-bold px-4 py-2 rounded-2xl bg-blue-200 h-fit">
                Select a chat to start Mentorship
              </p>
            </div>
          )}
          {Object.keys(student).length > 0 && (
            <main className="flex-1 h-full flex flex-col bg-white min-w-0 w-full">
              {/* Chat Header */}
              <header className="h-16 px-4 sm:px-6 border-b border-slate-200/80 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  {/* Mobile Back Button to Chat List View */}
                  <button
                    onClick={() => setShowListViewOnMobile(true)}
                    className="p-1.5 text-slate-600 hover:bg-slate-50 rounded-lg border border-slate-100 md:hidden flex items-center justify-center shrink-0"
                  >
                    <svg
                      className="w-5 h-5 transform rotate-180"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>

                  <div className="relative shrink-0">
                    <img
                      src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120"
                      alt={student.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-bold text-sm sm:text-base text-slate-900 truncate">
                      {student.name}
                    </h2>
                    <p className="text-xs text-slate-400 font-medium truncate">
                      B.Tech
                      {student?.department}, {obj[student?.batch - curr_year]}
                    </p>
                  </div>
                </div>

                {/* <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                  <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-xl border border-slate-100 transition flex items-center justify-center">
                    <MdVideocam className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-xl border border-slate-100 transition flex items-center justify-center">
                    <MdCall className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-xl border border-slate-100 transition flex items-center justify-center">
                    <MdMoreVert className="w-5 h-5" />
                  </button>
                </div> */}
              </header>

              {/* Independent Scroll Container for Conversation Body */}
              <div
                ref={chatContainerRef}
                onScroll={handleScroll}
                className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50/40 space-y-6 min-h-0 scrollbar-thin"
              >
                {/* Information Banner */}
                <div className="bg-indigo-50/50 border border-indigo-100/50 rounded-xl p-4 flex items-start gap-3 max-w-2xl mx-auto">
                  <div className="text-indigo-500 mt-0.5 shrink-0">
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h5 className="font-bold text-xs sm:text-sm text-indigo-950">
                      This is a mentorship conversation.
                    </h5>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                      Be respectful, honest, and clear in your communication.
                    </p>
                  </div>
                </div>

                {/* Date Divider */}

                {/* Messages Stream */}
                <div className="space-y-4 max-w-3xl mx-auto flex flex-col">
                  {messages.length > 0 &&
                    messages.map((msg, index) => {
                      const showDate =
                        index === 0 ||
                        formatDate(messages[index - 1].createdAt) !==
                          formatDate(msg.createdAt);
                      const isUser = msg.sender === userId;
                      return (
                        <React.Fragment key={msg._id}>
                          {showDate && (
                            <div className="flex items-center justify-center my-6">
                              <div className="h-px bg-slate-200 flex-1 max-w-xs"></div>
                              <span className="text-[10px] sm:text-[11px] font-semibold text-slate-400 uppercase tracking-wider mx-4">
                                {formatDate(msg.createdAt)}
                              </span>
                              <div className="h-px bg-slate-200 flex-1 max-w-xs"></div>
                            </div>
                          )}
                          <div
                            className={`flex gap-2.5 sm:gap-3 max-w-[90%] sm:max-w-[85%] ${isUser ? "self-end flex-row-reverse" : "self-start"}`}
                          >
                            {!isUser && (
                              <img
                                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120"
                                alt="student"
                                className="w-7 h-7 sm:w-8 rounded-full object-cover mt-0.5 shrink-0"
                              />
                            )}
                            <div className="flex flex-col">
                              <div
                                className={`p-3 sm:p-4 rounded-2xl text-xs sm:text-[14px] leading-relaxed shadow-sm ${
                                  isUser
                                    ? "bg-indigo-600 text-white rounded-tr-none"
                                    : "bg-white text-slate-800 border border-slate-100 rounded-tl-none"
                                }`}
                              >
                                {msg.text}
                              </div>
                              <div
                                className={`flex items-center gap-1 mt-1 text-[10px] text-slate-400 font-medium ${isUser ? "justify-end" : "justify-start"}`}
                              >
                                <span>
                                  {msg.createdAt
                                    ? new Date(
                                        msg.createdAt,
                                      ).toLocaleTimeString([], {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                        hour12: true,
                                      })
                                    : ""}
                                </span>
                                {isUser && (
                                  <span className="text-indigo-500 font-bold ml-0.5">
                                    ✓✓
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </React.Fragment>
                      );
                    })}
                  <div ref={messagesEndRef}></div>
                </div>
              </div>

              {/* Input Bar Footer */}
              <footer className="p-3 sm:p-4 border-t border-slate-200/80 bg-white shrink-0">
                <form
                  onSubmit={handleSendMessage}
                  className="max-w-3xl mx-auto flex items-center gap-2"
                >
                  <button
                    type="button"
                    className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition flex items-center justify-center shrink-0"
                  >
                    <MdAttachFile className="w-5 h-5" />
                  </button>
                  <div className="relative flex-1 flex items-center">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      placeholder="Type a message..."
                      className="w-full pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition"
                    />
                    <button
                      type="submit"
                      className="absolute right-3 text-slate-400 hover:text-slate-600 transition flex items-center justify-center"
                    >
                      <MdInsertEmoticon className="w-5 h-5" />
                    </button>
                  </div>
                  <button
                    type="submit"
                    className="p-2.5 sm:p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm shadow-indigo-200 transition shrink-0 flex items-center justify-center"
                  >
                    <MdSend className="w-5 h-5" />
                  </button>
                </form>
              </footer>
            </main>
          )}
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/30 z-40 lg:hidden backdrop-blur-sm"
        />
      )}
    </div>
  );
};

export default MyMentorships;
