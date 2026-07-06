import React from "react";
import { RoutePOI, SimulatedUser } from "../types";
import { MapPin, Tag, Sparkles, Camera, Quote, CheckCircle2, MessageSquare, Heart, ArrowRight } from "lucide-react";

interface POIPanelProps {
  poi: RoutePOI;
  poiIndex: number;
  onCheckIn: (poi: RoutePOI) => void;
  onPostMoment: (poi: RoutePOI) => void;
  onChatWithUser: (user: SimulatedUser) => void;
  isRouteStarted: boolean;
  onStartRoute: () => void;
}

export default function POIPanel({
  poi,
  poiIndex,
  onCheckIn,
  onPostMoment,
  onChatWithUser,
  isRouteStarted,
  onStartRoute
}: POIPanelProps) {
  
  // Custom styled photo cards representing real user uploads for this POI
  const userMoments = [
    {
      user: "麦子 (Mindy)",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
      img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=400",
      text: "午后阳光斜斜地落进来，手里的冰拿铁刚好解了闷热，真想在这里赖一整天。🍃",
      likes: 42
    },
    {
      user: "林一 (Eli)",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
      img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400",
      text: "拍照机位绝了！靠在红砖墙边配合复古绿色咖啡车，质感满满。📸",
      likes: 28
    }
  ];

  return (
    <div className="flex flex-col h-full bg-white overflow-y-auto">
      {/* POI Hero visual representing the store */}
      <div className="relative h-44 w-full bg-slate-900 overflow-hidden">
        <img
          src={
            poiIndex % 2 === 0
              ? "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=600"
              : "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=600"
          }
          alt={poi.name}
          className="w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
        
        {/* Floating Category Tag */}
        <span className="absolute top-4 left-4 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
          {poi.category}
        </span>
        
        {/* Spot title */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <div className="flex items-center space-x-1 text-[10px] text-gray-300">
            <MapPin className="w-3 h-3 text-brand-500 animate-bounce" />
            <span className="truncate">{poi.address}</span>
          </div>
          <h1 className="text-base font-black font-display mt-1">{poi.name}</h1>
          <div className="flex items-center space-x-1.5 text-[9px] text-brand-100 font-semibold uppercase tracking-wider mt-1">
            <span>点位 {poiIndex + 1} / POI DETAILED</span>
          </div>
        </div>
      </div>

      {/* Main Stats Scrollable container */}
      <div className="p-4 space-y-4 flex-1">
        {/* Shop Moments Feed */}
        <div className="space-y-2">
          <h3 className="text-[11px] font-extrabold text-gray-800 uppercase tracking-wider">
            📸 现场实时探索集锦
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {userMoments.map((m, i) => (
              <div key={i} className="border border-gray-100 rounded-xl overflow-hidden bg-white shadow-2xs">
                <div className="h-20 overflow-hidden relative bg-slate-100">
                  <img
                    src={m.img}
                    alt="user moment photo"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-1 left-1 flex items-center space-x-1 bg-black/55 backdrop-blur-xs px-1 rounded-full text-white scale-90 origin-left">
                    <img
                      src={m.avatar}
                      alt={m.user}
                      className="w-3.5 h-3.5 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="text-[7px] font-medium pr-0.5 truncate max-w-[45px]">{m.user}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Photospot / Camera Tips Card - Streamlined & Concise */}
        <div className="border border-gray-100 rounded-xl p-3.5 bg-slate-50 space-y-2.5">
          <h3 className="text-[11px] font-extrabold text-gray-800 uppercase tracking-wider flex items-center space-x-1.5">
            <Camera className="w-3.5 h-3.5 text-accent-peach" />
            <span>✨ 黄金打卡秘籍</span>
          </h3>

          <div className="space-y-2 text-[11px] text-gray-600">
            <div className="flex items-start space-x-1.5">
              <span className="text-gray-400 font-bold">机位：</span>
              <p className="font-semibold text-gray-800">{poi.bestPhotoSpot}</p>
            </div>
            
            <div className="flex items-start space-x-1.5">
              <span className="text-gray-400">技巧：</span>
              <p className="text-gray-500">{poi.photoAngle}。{poi.photoTips}</p>
            </div>

            {/* Keyword tags */}
            <div className="pt-1.5 border-t border-gray-200/50 flex items-center flex-wrap gap-1">
              <span className="text-[9px] text-gray-400 font-bold mr-1">适合文案：</span>
              {poi.copywriteKeywords.slice(0, 3).map((k) => (
                <span
                  key={k}
                  className="text-[9px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded-md font-semibold"
                >
                  #{k}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Section: Active People inside the shop - Streamlined */}
        <div className="space-y-2.5">
          <div className="flex justify-between items-center">
            <h3 className="text-[11px] font-extrabold text-gray-800 uppercase tracking-wider">
              👥 同样路线的在线同路人
            </h3>
            <span className="text-[9px] text-brand-600 font-bold">
              {poi.simulatedUsers.length}人在附近
            </span>
          </div>
          
          <div className="space-y-1.5">
            {poi.simulatedUsers.map((u) => (
              <div
                key={u.uid}
                className="flex items-center justify-between p-2.5 rounded-xl border border-gray-50 bg-white shadow-xs hover:border-brand-100 transition-all"
              >
                <div className="flex items-center space-x-2 flex-1 min-w-0 mr-1.5">
                  <div className="relative shrink-0">
                    <img
                      src={u.avatar}
                      alt={u.username}
                      className="w-8 h-8 rounded-full object-cover border border-gray-100"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-green-500 border border-white" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center space-x-1.5">
                      <span className="text-xs font-bold text-gray-800">{u.username}</span>
                      <span className="text-[8px] bg-brand-50 text-brand-600 px-1 rounded-md font-semibold">
                        {u.matchingScore}% 契合
                      </span>
                    </div>
                    <p className="text-[9px] text-brand-500 truncate mt-0.5">
                      📍 {u.currentVibe}
                    </p>
                  </div>
                </div>
                <button
                  id={`btn-chat-poi-user-${u.uid}`}
                  onClick={() => onChatWithUser(u)}
                  className="bg-brand-50 hover:bg-brand-100 text-brand-600 px-2 py-1 rounded-lg text-[9px] font-bold transition-all shrink-0 flex items-center space-x-0.5 cursor-pointer"
                >
                  <MessageSquare className="w-3 h-3" />
                  <span>聊一聊</span>
                </button>
              </div>
            ))}
          </div>
        </div>


      </div>

      {/* POI Action Footer */}
      <div className="p-4 border-t border-gray-100 bg-white grid grid-cols-2 gap-3 sticky bottom-0">
        {!isRouteStarted ? (
          <button
            id="btn-poi-start-route"
            onClick={onStartRoute}
            className="col-span-2 bg-brand-500 hover:bg-brand-600 text-white font-black py-3.5 px-4 rounded-xl text-xs shadow-md shadow-brand-500/20 transition-all flex items-center justify-center space-x-1.5 cursor-pointer animate-pulse"
          >
            <Sparkles className="w-4 h-4" />
            <span>开始我的探索路线 (Start Route)</span>
          </button>
        ) : (
          <>
            <button
              id="btn-poi-checkin"
              onClick={() => onCheckIn(poi)}
              className="bg-slate-100 hover:bg-slate-200 text-gray-700 font-semibold py-3 px-4 rounded-xl text-xs transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-brand-500" />
              <span>拍照记录</span>
            </button>
            <button
              id="btn-poi-draft-post"
              onClick={() => onPostMoment(poi)}
              className="bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3 px-4 rounded-xl text-xs shadow-md shadow-brand-500/10 transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>一键发帖</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
