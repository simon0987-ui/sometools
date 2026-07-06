import React, { useState, useEffect, useRef } from "react";
import { SimulatedUser, ChatMessage } from "../types";
import { Send, ArrowLeft, Shield, MapPin, Smile, MessageSquareCode, Loader, Sparkles } from "lucide-react";

interface SocialChatProps {
  user: SimulatedUser;
  onBack: () => void;
  onSendMessage: (msg: string) => void;
  chatHistory: ChatMessage[];
  isReplying: boolean;
}

export default function SocialChat({
  user,
  onBack,
  onSendMessage,
  chatHistory,
  isReplying
}: SocialChatProps) {
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Pre-configured warm icebreakers based on user interests and current place
  const icebreakers = [
    { label: "📍 顺路搭伙", text: "嗨，我正好也在这条漫游线上！要不要一起拼个桌，或者搭伴走一程？" },
    { label: "☕ 问问招牌", text: `嗨！看你正在这里，他们家有什么招牌特调咖啡或者甜品推荐吗？` },
    { label: "📸 求拍打卡", text: "哈喽，我也想去那个绝佳机位拍照，你现在方便帮我顺手按一张胶片吗？" },
    { label: "🎶 聊聊兴趣", text: `哈喽，看到你也喜欢「${user.interests[0]}」，感觉在这家店放空和这个超搭！` }
  ];

  const handleSend = () => {
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText("");
  };

  // Auto-scroll to the bottom of the chat list
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isReplying]);

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      {/* Chat Header */}
      <div className="p-4 bg-white border-b border-gray-100 flex items-center justify-between z-10 sticky top-0 shadow-xs">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="p-1 rounded-lg hover:bg-slate-100 text-gray-500 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-2.5">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.username}
                className="w-10 h-10 rounded-full object-cover border border-brand-100"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-xs font-bold text-gray-800">{user.username}</span>
                <span className="text-[9px] bg-brand-50 text-brand-600 font-bold px-1.5 py-0.5 rounded-full">
                  兴趣重合度 {user.matchingScore}%
                </span>
              </div>
              <p className="text-[10px] text-gray-400 truncate max-w-[150px]">今日心情：{user.currentVibe}</p>
            </div>
          </div>
        </div>
        
        {/* Anti-harassment trust note */}
        <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 text-[9px] font-semibold">
          <Shield className="w-3 h-3 text-brand-500" />
          <span>实名同路人</span>
        </div>
      </div>

      {/* Mini Companion Profile Card */}
      <div className="bg-white p-4 border-b border-gray-100 m-3 rounded-2xl shadow-xs">
        <span className="text-[9px] font-bold text-brand-500 tracking-wider uppercase bg-brand-50 px-2 py-0.5 rounded-full">
          同路契合卡 / MATCH CARD
        </span>
        <p className="text-xs text-gray-600 mt-2 font-medium">“{user.bio}”</p>
        
        <div className="flex flex-wrap gap-1.5 mt-3">
          {user.interests.map((interest) => (
            <span
              key={interest}
              className="text-[10px] bg-slate-50 text-slate-600 border border-slate-100 px-2 py-0.5 rounded-md"
            >
              # {interest}
            </span>
          ))}
        </div>
      </div>

      {/* Message List Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
        <div className="text-center">
          <span className="inline-block px-2.5 py-1 rounded-full bg-gray-200/50 text-gray-400 text-[9px] font-medium uppercase tracking-wider">
            基于共同路线及兴趣开启轻社交
          </span>
        </div>

        {chatHistory.map((msg) => {
          const isMe = msg.senderId === "user";
          return (
            <div
              key={msg.id}
              className={`flex items-start ${isMe ? "justify-end" : "justify-start"} space-x-2`}
            >
              {!isMe && (
                <img
                  src={msg.avatar}
                  alt={msg.senderName}
                  className="w-8 h-8 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              )}
              <div className="max-w-[70%]">
                <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                  isMe
                    ? "bg-brand-500 text-white rounded-tr-none shadow-sm shadow-brand-500/10"
                    : "bg-white text-gray-800 border border-gray-100 rounded-tl-none shadow-xs"
                }`}>
                  {msg.text}
                </div>
                <div className={`text-[8px] text-gray-400 mt-1 ${isMe ? "text-right" : "text-left"}`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
              {isMe && (
                <img
                  src={msg.avatar}
                  alt={msg.senderName}
                  className="w-8 h-8 rounded-full object-cover border border-gray-100"
                  referrerPolicy="no-referrer"
                />
              )}
            </div>
          );
        })}

        {/* Typing indicator */}
        {isReplying && (
          <div className="flex items-start space-x-2">
            <img
              src={user.avatar}
              alt={user.username}
              className="w-8 h-8 rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-none border border-gray-100 flex items-center space-x-1">
              <Loader className="w-3.5 h-3.5 text-brand-500 animate-spin" />
              <span className="text-[10px] text-gray-400">正在敲字回复中...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Icebreakers Prompts overlay */}
      <div className="bg-slate-50 px-4 py-2 border-t border-gray-100 flex items-center space-x-2 overflow-x-auto select-none">
        <div className="flex items-center space-x-1 mr-1 text-brand-500 font-bold shrink-0">
          <Sparkles className="w-3.5 h-3.5" />
          <span className="text-[10px]">一键破冰：</span>
        </div>
        <div className="flex space-x-2 pb-0.5">
          {icebreakers.map((ice, i) => (
            <button
              key={i}
              id={`btn-icebreaker-${i}`}
              onClick={() => onSendMessage(ice.text)}
              className="bg-white hover:bg-brand-50 hover:text-brand-700 text-gray-600 border border-gray-200/60 px-3 py-1 rounded-full text-[10px] font-semibold transition-all shrink-0 shadow-2xs cursor-pointer"
            >
              {ice.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Message Footer */}
      <div className="p-3 bg-white border-t border-gray-100 flex items-center space-x-2">
        <input
          id="input-chat-message"
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder={`给同频的 ${user.username} 发送消息...`}
          className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-brand-500 transition-colors"
        />
        <button
          id="btn-send-chat"
          onClick={handleSend}
          className="bg-brand-500 hover:bg-brand-600 text-white p-2.5 rounded-xl shadow-md shadow-brand-500/10 transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4 fill-white" />
        </button>
      </div>
    </div>
  );
}
