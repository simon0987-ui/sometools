import React from "react";
import { UserMoment, SimulatedUser } from "../types";
import { Heart, MessageSquare, Compass, Send, Sparkles, Navigation } from "lucide-react";

interface WanderFeedProps {
  moments: UserMoment[];
  onLikeMoment: (momentId: string) => void;
  onChatWithUser: (user: SimulatedUser) => void;
}

export default function WanderFeed({
  moments,
  onLikeMoment,
  onChatWithUser
}: WanderFeedProps) {

  // Create a quick SimulatedUser profile for a moment author to allow chat bridging
  const getSimulatedUserFromMoment = (m: UserMoment): SimulatedUser => {
    return {
      uid: `user-feed-${m.id}`,
      username: m.username,
      avatar: m.avatar,
      bio: `热爱生活漫游，对「${m.mood}」有独到心得。`,
      interests: ["城市探索", m.mood, "黑胶唱片", "生活美学"],
      matchingScore: Math.floor(Math.random() * 20) + 75,
      currentVibe: `刚刚打卡了 ${m.poiName || m.routeName}`,
      lastActive: "刚刚",
      greetMessage: `嗨！看到你点赞了我在「${m.poiName || m.routeName}」发的 Moment。你今天也在附近逛逛吗？`
    };
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-y-auto">
      {/* Community Header Banner */}
      <div className="bg-gradient-to-r from-brand-600 to-brand-500 p-5 text-white relative overflow-hidden shrink-0 shadow-sm">
        <div className="absolute right-0 top-0 w-24 h-24 bg-white/10 rounded-full blur-xl -z-1" />
        <div className="inline-flex items-center space-x-1 bg-white/20 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
          <Compass className="w-3.5 h-3.5 animate-spin-slow" />
          <span>地点灵感 · Place Moments</span>
        </div>
        <h1 className="text-base font-bold font-display mt-2">梧桐下，找到同频的有趣灵魂</h1>
        <p className="text-[10px] text-brand-100 mt-1 leading-relaxed">
          这里汇集了今日在城市漫游的探索者们。因为走过同一条路线，呼吸过相同的空气，我们的心跳在此契合。
        </p>
      </div>

      {/* Moment List */}
      <div className="p-4 space-y-4">
        {moments.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-2xl border border-gray-100 p-6">
            <Sparkles className="w-8 h-8 text-brand-300 mx-auto mb-2 animate-bounce" />
            <p className="text-xs font-bold text-gray-500">这里还没有地点分享</p>
            <p className="text-[10px] text-gray-400 mt-1">走两步并在打卡点发布图文，成为第一个留下地点灵感的人吧！</p>
          </div>
        ) : (
          moments.map((moment) => {
            const isUserPost = moment.id.startsWith("user-post-");
            return (
              <div
                key={moment.id}
                className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-3 hover:border-brand-100 transition-all"
              >
                {/* User Info Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <img
                      src={moment.avatar}
                      alt={moment.username}
                      className="w-10 h-10 rounded-full object-cover border border-gray-100"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="text-xs font-bold text-gray-800">{moment.username}</span>
                        {isUserPost && (
                          <span className="text-[9px] bg-brand-500 text-white font-bold px-1.5 py-0.2 rounded">
                            我
                          </span>
                        )}
                      </div>
                      <p className="text-[9px] text-gray-400">{moment.time}</p>
                    </div>
                  </div>
                  
                  {/* Mood Icon Tag */}
                  <span className="text-[10px] font-bold bg-brand-50 text-brand-600 px-2 py-0.5 rounded-full">
                    {moment.mood}
                  </span>
                </div>

                {/* Shared Route indicator */}
                <div className="bg-slate-50 p-2 rounded-xl text-[10px] flex items-center justify-between text-gray-500">
                  <div className="flex items-center space-x-1.5 truncate mr-1">
                    <Navigation className="w-3.5 h-3.5 text-brand-500 rotate-45" />
                    <span className="font-semibold text-gray-700 truncate">{moment.routeName}</span>
                    {moment.poiName && (
                      <span className="text-brand-600 font-bold truncate"> · @{moment.poiName}</span>
                    )}
                  </div>
                  <span className="text-[8px] text-gray-400 shrink-0">同路打卡</span>
                </div>

                {/* Content Text */}
                <p className="text-xs text-gray-700 leading-relaxed font-normal whitespace-pre-line">
                  {moment.content}
                </p>

                {/* Attached Image if present */}
                {moment.image && (
                  <div className="rounded-xl overflow-hidden aspect-video relative bg-slate-100 max-h-48">
                    <img
                      src={moment.image}
                      alt="shared photospot"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                {/* Action Buttons: Like, Comment, Chat */}
                <div className="flex items-center justify-between pt-2.5 border-t border-gray-50">
                  <button
                    id={`btn-like-moment-${moment.id}`}
                    onClick={() => onLikeMoment(moment.id)}
                    className="flex items-center space-x-1.5 text-gray-400 hover:text-rose-500 transition-colors text-xs font-medium cursor-pointer"
                  >
                    <Heart className={`w-4 h-4 ${moment.hasLiked ? "text-rose-500 fill-rose-500" : ""}`} />
                    <span className={moment.hasLiked ? "text-rose-600 font-bold" : ""}>
                      {moment.likes}
                    </span>
                  </button>

                  <div className="flex items-center space-x-4">
                    {/* Direct Chat with author */}
                    <button
                      id={`btn-chat-author-${moment.id}`}
                      onClick={() => onChatWithUser(getSimulatedUserFromMoment(moment))}
                      className="flex items-center space-x-1.5 text-brand-600 hover:text-brand-700 transition-colors text-xs font-bold cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>与作者聊天</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
