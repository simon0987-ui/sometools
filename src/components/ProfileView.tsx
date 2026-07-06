import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronLeft, 
  MapPin, 
  Heart, 
  BookOpen, 
  Compass, 
  Calendar, 
  Share2, 
  Award,
  Eye,
  Star,
  Camera,
  Edit3,
  Users,
  Check,
  Plus,
  Bookmark,
  Map,
  X,
  Sparkles,
  User,
  Hash,
  Activity,
  HeartCrack
} from "lucide-react";
import { UserMoment, Route } from "../types";

interface ProfileViewProps {
  onBackToHome?: () => void;
  moments: UserMoment[];
  onLikeMoment: (momentId: string) => void;
  userProfile: {
    username: string;
    avatar: string;
    coverImage: string;
    redId: string;
    bio: string;
    gender: string;
    age: number;
    constellation: string;
    city: string;
    tags: string[];
    followingCount: number;
    followersCount: number;
  };
  onUpdateProfile: (profile: any) => void;
  onLoadSavedRoute?: (style: string, rate: string, city: string, routeName: string) => void;
}

const backgroundPresets = [
  { name: "梧桐区夏影", url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600" },
  { name: "落日胡同瓦片", url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=600" },
  { name: "极简硬朗灰", url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600" },
  { name: "东京斜阳街角", url: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=600" }
];

const avatarPresets = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150", // Mika default
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150", // Mindy lookalike
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150", // Male stylish
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150", // Cute smile
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"  // Casual camera male
];

export default function ProfileView({
  onBackToHome,
  moments,
  onLikeMoment,
  userProfile,
  onUpdateProfile,
  onLoadSavedRoute
}: ProfileViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<"notes" | "saved">("notes");
  const [showEditModal, setShowEditModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showFollowsModal, setShowFollowsModal] = useState<"following" | "followers" | null>(null);

  // Form states for profile editing
  const [editForm, setEditForm] = useState({ ...userProfile });
  const [tagInput, setTagInput] = useState("");

  // Preset simulated users for followers/following list
  const [simulatedFollows, setSimulatedFollows] = useState({
    following: [
      { id: "companion-1", name: "麦子 (Mindy)", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150", bio: "记录北京屋顶日光 📸", isFollowing: true },
      { id: "companion-2", name: "林一 (Eli)", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150", bio: "安福路梧桐收集家 🍂", isFollowing: true },
      { id: "companion-3", name: "桃子 (Momo)", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150", bio: "专治各种拍照不开心 ✨", isFollowing: true }
    ],
    followers: [
      { id: "companion-1", name: "麦子 (Mindy)", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150", bio: "记录北京屋顶日光 📸", isFollowing: true },
      { id: "companion-4", name: "阿泽 (Zack)", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150", bio: "野生胶片摄影博主 🎞️", isFollowing: false },
      { id: "companion-5", name: "甜甜 (Sweetie)", avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=150", bio: "走走停停 捕捉美好 🌻", isFollowing: false }
    ]
  });

  // Filter moments
  // Users own notes (either matched by username or has a user-created prefix)
  const myNotes = moments.filter(m => 
    m.username === userProfile.username || 
    m.id.startsWith("user-post-") || 
    m.id.startsWith("feed-user-")
  );

  // Liked moments by others
  const myLiked = moments.filter(m => 
    m.hasLiked && 
    m.username !== userProfile.username && 
    !m.id.startsWith("user-post-") && 
    !m.id.startsWith("feed-user-")
  );

  // Preset saved routes for "收藏" tab
  const savedRoutes = [
    {
      id: "saved-route-1",
      name: "安福路「经典法式复古电影感路线」",
      city: "上海",
      style: "法式复古",
      rate: "95%",
      distance: "2.4km",
      time: "1.1小时",
      rating: "⭐⭐⭐⭐⭐",
      image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=400",
      spots: "RAC Bar → 话剧中心红砖墙 → Sunflour落地窗",
      highlight: "RAC墨绿吧台、经典戏剧海报墙"
    },
    {
      id: "saved-route-2",
      name: "鼓楼胡同「慢调红墙复古扫街线」",
      city: "北京",
      style: "日系轻复古",
      rate: "92%",
      distance: "3.1km",
      time: "1.5小时",
      rating: "⭐⭐⭐⭐⭐",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=400",
      spots: "鼓楼咖啡观景台 → 烟袋斜街旧书铺 → 什刹海码头落日",
      highlight: "鼓楼古老红墙、什刹海金色波光"
    },
    {
      id: "saved-route-3",
      name: "静安古刹「金顶下的多巴胺一刻线」",
      city: "上海",
      style: "多米诺多巴胺",
      rate: "89%",
      distance: "1.8km",
      time: "1小时",
      rating: "⭐⭐⭐⭐",
      image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=400",
      spots: "静安寺广场 → 巨鹿路涂鸦墙 → 手作复古市集",
      highlight: "静安红砖夕阳、波普色彩碰撞"
    }
  ];

  // Calculate dynamic sum of likes for user's notes
  const ownLikesCount = myNotes.reduce((acc, curr) => acc + curr.likes, 0);
  const totalLikesDisplay = (89000 + ownLikesCount).toLocaleString(); // 8.9w starter + real-time additions

  const handleEditProfileOpen = () => {
    setEditForm({ ...userProfile });
    setShowEditModal(true);
  };

  const handleSaveProfile = () => {
    onUpdateProfile(editForm);
    setShowEditModal(false);
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !editForm.tags.includes(tagInput.trim())) {
      setEditForm(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput("");
    }
  };

  const handleRemoveTag = (indexToRemove: number) => {
    setEditForm(prev => ({
      ...prev,
      tags: prev.tags.filter((_, idx) => idx !== indexToRemove)
    }));
  };

  const toggleFollow = (type: "following" | "followers", id: string) => {
    setSimulatedFollows(prev => {
      const updatedList = prev[type].map(item => {
        if (item.id === id) {
          const nextState = !item.isFollowing;
          // Update parent profile counts too
          const diff = nextState ? 1 : -1;
          onUpdateProfile({
            ...userProfile,
            followingCount: Math.max(0, userProfile.followingCount + diff)
          });
          return { ...item, isFollowing: nextState };
        }
        return item;
      });
      return {
        ...prev,
        [type]: updatedList
      };
    });
  };

  return (
    <div className="flex flex-col h-full bg-[#faf9fc] overflow-y-auto font-sans relative">
      
      {/* 1. TOP INTERACTIVE PROFILE COVER BANNER */}
      <div className="h-44 relative shrink-0 overflow-hidden bg-neutral-900">
        <img 
          src={userProfile.coverImage} 
          alt="Profile cover" 
          className="w-full h-full object-cover opacity-85 transition-all duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Change Banner Quick Preset buttons (Floating) */}
        <div className="absolute top-4 right-4 flex items-center space-x-2 z-10">
          <div className="dropdown relative group">
            <button
              className="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md text-[10px] font-bold text-white flex items-center space-x-1 border border-white/20 hover:bg-black/60 cursor-pointer"
              title="切换封面背景"
            >
              <Camera className="w-3 h-3" />
              <span>切换背景</span>
            </button>
            <div className="absolute right-0 top-7 w-40 bg-white/95 backdrop-blur-lg rounded-xl shadow-xl border border-gray-100 p-1.5 hidden group-hover:block hover:block z-50 animate-fade-in">
              <p className="text-[9px] text-gray-400 font-bold px-2 py-1 uppercase tracking-wider">选择精美封面</p>
              {backgroundPresets.map((bg, idx) => (
                <button
                  key={idx}
                  onClick={() => onUpdateProfile({ ...userProfile, coverImage: bg.url })}
                  className="w-full text-left text-[11px] font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-700 px-2.5 py-1.5 rounded-lg transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>{bg.name}</span>
                  {userProfile.coverImage === bg.url && <Check className="w-3 h-3 text-brand-500" />}
                </button>
              ))}
            </div>
          </div>
        </div>


      </div>

      {/* 2. OVERLAPPING AVATAR & MAIN TEXT AREA (Xiaohongshu & Douyin Style) */}
      <div className="px-4 pb-4 shrink-0 relative z-10">
        
        {/* Avatar & Fast Actions Row */}
        <div className="flex items-end justify-between -mt-10 mb-2">
          {/* Large Overlapping Avatar */}
          <div className="relative group">
            <div className="w-22 h-22 rounded-full p-1 bg-white shadow-md flex items-center justify-center overflow-hidden">
              <img
                src={userProfile.avatar}
                alt={userProfile.username}
                className="w-full h-full rounded-full object-cover transition-all duration-300 group-hover:brightness-90"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Quick avatar selection icon overlay */}
            <div className="dropdown absolute bottom-0 right-0">
              <button 
                className="p-1.5 bg-brand-500 text-white rounded-full shadow-md border-2 border-white hover:bg-brand-600 cursor-pointer group-hover:scale-105 transition-all"
                title="选择头像"
              >
                <Edit3 className="w-2.5 h-2.5" />
              </button>
              <div className="absolute left-6 bottom-0 w-32 bg-white rounded-xl shadow-xl border border-gray-100 p-1.5 hidden group-hover:block hover:block z-50">
                <p className="text-[8px] text-gray-400 font-bold px-1.5 pb-1 text-center">极速换装</p>
                <div className="grid grid-cols-3 gap-1">
                  {avatarPresets.map((av, idx) => (
                    <button
                      key={idx}
                      onClick={() => onUpdateProfile({ ...userProfile, avatar: av })}
                      className="w-8 h-8 rounded-full overflow-hidden border border-gray-100 hover:border-brand-500 transition-colors cursor-pointer"
                    >
                      <img src={av} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* User action buttons: Xiaohongshu Pill style */}
          <div className="flex items-center space-x-1.5 pt-4">
            <button
              onClick={handleEditProfileOpen}
              className="px-4 py-1.5 rounded-full text-[11px] font-black text-gray-700 bg-white border border-gray-200/80 hover:bg-gray-50 active:scale-95 transition-all cursor-pointer flex items-center space-x-1 shadow-2xs"
            >
              <Edit3 className="w-3 h-3 text-brand-500" />
              <span>编辑资料</span>
            </button>
            
            <button
              onClick={() => setShowShareModal(true)}
              className="w-8 h-8 rounded-full bg-white border border-gray-200/80 flex items-center justify-center text-gray-600 hover:bg-gray-50 active:scale-95 transition-all cursor-pointer shadow-2xs"
              title="分享主页"
            >
              <Share2 className="w-3.5 h-3.5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* User Info Texts */}
        <div className="text-left mt-2 space-y-2">
          <div>
            <h2 className="text-lg font-black text-gray-900 leading-tight">
              {userProfile.username}
            </h2>
          </div>

          {/* Dynamic Info Badges (RED style gender + constellation capsules) */}
          <div className="flex flex-wrap gap-1.5">
            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center space-x-0.5 border ${
              userProfile.gender === "female" 
                ? "bg-rose-50 border-rose-100/60 text-rose-500" 
                : "bg-blue-50 border-blue-100/60 text-blue-500"
            }`}>
              <span>{userProfile.gender === "female" ? "♀" : "♂"}</span>
              <span>{userProfile.age}岁</span>
            </span>

            <span className="text-[9px] font-bold bg-amber-50 border border-amber-100/50 text-amber-600 px-2 py-0.5 rounded-full">
              {userProfile.constellation}
            </span>

            <span className="text-[9px] font-bold bg-slate-100 border border-slate-200/40 text-gray-600 px-2 py-0.5 rounded-full flex items-center space-x-1">
              <Activity className="w-2.5 h-2.5 text-brand-500 shrink-0" />
              <span>漫游家</span>
            </span>
          </div>

          {/* Interactive Biography */}
          <div className="bg-slate-50/80 rounded-2xl p-3 border border-gray-100/50">
            <p className="text-[11px] text-gray-600 leading-relaxed font-medium whitespace-pre-wrap">
              {userProfile.bio || "点击「编辑资料」写下你的自我介绍吧，让同频漫游者更懂你。🌸"}
            </p>
          </div>

          {/* Personal Tags */}
          {userProfile.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {userProfile.tags.map((tag, i) => (
                <span 
                  key={i} 
                  className="text-[9px] bg-brand-50 text-brand-600 font-bold px-2.5 py-0.5 rounded-md border border-brand-100/30"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* 3. XIAOHONGSHU TABS SELECTOR (作品 / 收藏) */}
      <div className="bg-white border-y border-gray-100 shrink-0 sticky top-0 z-20 shadow-3xs">
        <div className="flex justify-around items-center h-11 relative">
          <button
            onClick={() => setActiveSubTab("notes")}
            className={`flex-1 h-full text-xs font-black flex items-center justify-center space-x-1 transition-all cursor-pointer relative ${
              activeSubTab === "notes" ? "text-brand-600" : "text-gray-400 hover:text-gray-600"
            }`}
          >
            <span>作品</span>
            <span className="text-[9px] bg-brand-50 text-brand-500 px-1.5 py-0.2 rounded-full font-bold">
              {myNotes.length}
            </span>
            {activeSubTab === "notes" && (
              <motion.div 
                layoutId="tab-underline"
                className="absolute bottom-0 left-1/3 right-1/3 h-0.7 bg-brand-500 rounded-full" 
              />
            )}
          </button>

          <button
            onClick={() => setActiveSubTab("saved")}
            className={`flex-1 h-full text-xs font-black flex items-center justify-center space-x-1 transition-all cursor-pointer relative ${
              activeSubTab === "saved" ? "text-brand-600" : "text-gray-400 hover:text-gray-600"
            }`}
          >
            <span>收藏路线</span>
            <span className="text-[9px] bg-brand-50 text-brand-500 px-1.5 py-0.2 rounded-full font-bold">
              {savedRoutes.length}
            </span>
            {activeSubTab === "saved" && (
              <motion.div 
                layoutId="tab-underline"
                className="absolute bottom-0 left-1/3 right-1/3 h-0.7 bg-brand-500 rounded-full" 
              />
            )}
          </button>
        </div>
      </div>

      {/* 4. TAB CONTENT: DYNAMIC 2-COLUMN WATERFALL / GRID (RED STYLE) */}
      <div className="p-3.5 flex-1 pb-24">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: 笔记 (My Notes 2-Column Waterfall) */}
          {activeSubTab === "notes" && (
            <motion.div
              key="notes-pane"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {myNotes.length === 0 ? (
                <div className="py-12 px-6 text-center space-y-4 bg-white rounded-2xl border border-gray-100/80">
                  <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-gray-400 mx-auto">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-gray-700">暂无漫步作品</p>
                    <p className="text-[10px] text-gray-400 leading-relaxed max-w-[200px] mx-auto">
                      去探索一条路线，在打卡点发布你的第一篇精美瞬间图文吧！
                    </p>
                  </div>
                  <button
                    onClick={onBackToHome}
                    className="bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-[10px] px-4 py-2 rounded-xl transition-colors cursor-pointer inline-flex items-center space-x-1 shadow-sm"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>立即探索出发</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {myNotes.map((note) => (
                    <motion.div
                      key={note.id}
                      layout
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.985 }}
                      className="bg-white rounded-xl overflow-hidden border border-gray-100/80 shadow-xs flex flex-col group cursor-pointer"
                    >
                      {/* Note Cover */}
                      <div className="aspect-[4/5] w-full bg-slate-100 overflow-hidden relative">
                        {note.image ? (
                          <img 
                            src={note.image} 
                            alt="" 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-tr from-brand-50 to-emerald-50/60 flex items-center justify-center">
                            <BookOpen className="w-8 h-8 text-brand-300" />
                          </div>
                        )}
                        
                        {/* Custom mood tag overlay */}
                        <div className="absolute top-2 left-2 bg-black/45 backdrop-blur-md px-2 py-0.5 rounded-md text-white text-[8px] font-black">
                          {note.mood}
                        </div>
                      </div>

                      {/* Note Content */}
                      <div className="p-2 flex-1 flex flex-col justify-between text-left space-y-2">
                        <div className="space-y-1">
                          {/* Route link indicator */}
                          <div className="flex items-center text-[8px] text-brand-500 font-extrabold truncate">
                            <MapPin className="w-2 h-2 mr-0.5 shrink-0" />
                            <span>{note.poiName || "打卡地"}</span>
                          </div>
                          
                          <p className="text-[10px] font-black text-gray-800 line-clamp-2 leading-tight">
                            {note.content}
                          </p>
                        </div>

                        {/* Note Footer: Plays & Likes Display / No Avatar */}
                        <div className="flex items-center justify-between pt-1.5 border-t border-gray-50 shrink-0 text-[10px]">
                          <div className="text-gray-400 font-medium shrink-0">
                            <span>{note.likes * 7 + 34} 播放</span>
                          </div>
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onLikeMoment(note.id);
                            }}
                            className="flex items-center space-x-0.5 hover:opacity-80 cursor-pointer text-rose-500 font-bold"
                          >
                            <Heart className={`w-3 h-3 ${note.hasLiked ? "fill-rose-500 text-rose-500" : "text-gray-300"}`} />
                            <span className="text-gray-400">
                              {note.likes} 点赞
                            </span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 2: 收藏路线 (Saved Routes Tab) */}
          {activeSubTab === "saved" && (
            <motion.div
              key="saved-pane"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-3 text-left"
            >
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">我的定制路线模板 ({savedRoutes.length})</span>
                <span className="text-[9px] text-brand-600 font-bold bg-brand-50 px-2 py-0.5 rounded-full flex items-center space-x-0.5">
                  <Star className="w-2.5 h-2.5 fill-brand-500 text-brand-500 animate-pulse" />
                  <span>五星精选店推荐</span>
                </span>
              </div>

              {savedRoutes.map((route) => (
                <div
                  key={route.id}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xs p-3 flex items-start space-x-3 hover:shadow-md transition-shadow"
                >
                  {/* Route Image */}
                  <div className="w-18 h-22 rounded-xl overflow-hidden bg-slate-100 shrink-0 relative">
                    <img 
                      src={route.image} 
                      alt={route.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-1 left-1 bg-black/50 backdrop-blur-md px-1.5 py-0.2 rounded text-white text-[7px] font-black">
                      {route.city}
                    </div>
                  </div>

                  {/* Route Text Details */}
                  <div className="min-w-0 flex-1 flex flex-col justify-between h-22">
                    <div className="space-y-1">
                      <h4 className="text-[11px] font-black text-gray-900 leading-snug line-clamp-1">
                        {route.name}
                      </h4>
                      <p className="text-[9px] text-gray-400 font-medium">
                        亮点：{route.highlight}
                      </p>
                      <div className="flex items-center space-x-1 text-[8px] text-brand-600 font-extrabold bg-brand-50 px-2 py-0.5 rounded w-fit">
                        <Map className="w-2.5 h-2.5 mr-0.5 shrink-0" />
                        <span>路径: {route.spots}</span>
                      </div>
                    </div>

                    {/* Footer Row */}
                    <div className="flex items-center justify-between pt-1 border-t border-gray-50">
                      <span className="text-[9px] font-black text-gray-700">
                        {route.distance?.replace(/[\u4e00-\u9fa5]/g, "").split(/\s+/)[0].trim()} · {route.time?.replace(/小时/g, "h").replace(/分钟/g, "m").replace(/[\u4e00-\u9fa5]/g, "").split(/\s+/)[0].trim()}
                      </span>
                      <button
                        onClick={() => {
                          if (onLoadSavedRoute) {
                            onLoadSavedRoute(route.style, route.rate, route.city, route.name);
                          }
                        }}
                        className="bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-extrabold text-[9px] px-3 py-1 rounded-lg transition-all shadow-xs cursor-pointer flex items-center space-x-0.5"
                      >
                        <Compass className="w-2.5 h-2.5" />
                        <span>再次漫游</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* ========================================================================= */}
      {/* 5. SLIDE-UP EDIT PROFILE BOTTOM SHEET MODAL (XIAOHONGSHU & DOUYIN STYLE) */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {showEditModal && (
          <div className="absolute inset-0 z-50 flex items-end justify-center">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowEditModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
            />
            
            {/* Sheet */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="bg-white rounded-t-[32px] w-full max-h-[85%] overflow-y-auto p-5 pb-8 shadow-2xl relative z-10 flex flex-col space-y-4 border-t border-gray-100"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-gray-50">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <span className="text-xs font-black text-gray-900 font-sans">编辑个人资料</span>
                <button
                  id="btn-save-profile-form"
                  onClick={handleSaveProfile}
                  className="bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-[11px] px-4 py-1.5 rounded-full transition-colors cursor-pointer"
                >
                  保存
                </button>
              </div>

              {/* Form Content */}
              <div className="space-y-4 text-left overflow-y-auto pr-1">
                
                {/* 1. Nickname */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">昵称 (Nickname)</label>
                  <input
                    type="text"
                    value={editForm.username}
                    onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                    className="w-full bg-slate-50 border border-gray-100 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-brand-500"
                    placeholder="请输入你的昵称"
                  />
                </div>

                {/* 2. Red ID */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">专属 ID 号</label>
                  <input
                    type="text"
                    value={editForm.redId}
                    onChange={(e) => setEditForm({ ...editForm, redId: e.target.value })}
                    className="w-full bg-slate-50 border border-gray-100 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-brand-500"
                    placeholder="请输入专属唯一ID"
                  />
                </div>

                {/* 3. Biography */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">个性签名 (Bio)</label>
                  <textarea
                    value={editForm.bio}
                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                    rows={3}
                    className="w-full bg-slate-50 border border-gray-100 rounded-xl px-3 py-2 text-xs font-semibold leading-relaxed focus:outline-none focus:border-brand-500 resize-none"
                    placeholder="写几句话介绍下你吧，捕捉浪漫一刻！"
                  />
                </div>

                {/* 4. Gender / Age / Constellation */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">性别</label>
                    <select
                      value={editForm.gender}
                      onChange={(e) => setEditForm({ ...editForm, gender: e.target.value })}
                      className="w-full bg-slate-50 border border-gray-100 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none focus:border-brand-500 cursor-pointer"
                    >
                      <option value="female">♀ 女</option>
                      <option value="male">♂ 男</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">年龄</label>
                    <input
                      type="number"
                      value={editForm.age}
                      onChange={(e) => setEditForm({ ...editForm, age: parseInt(e.target.value) || 20 })}
                      className="w-full bg-slate-50 border border-gray-100 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-brand-500"
                      min={1}
                      max={120}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">星座</label>
                    <select
                      value={editForm.constellation}
                      onChange={(e) => setEditForm({ ...editForm, constellation: e.target.value })}
                      className="w-full bg-slate-50 border border-gray-100 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none focus:border-brand-500 cursor-pointer"
                    >
                      <option value="双子座 ♊">双子座 ♊</option>
                      <option value="白羊座 ♈">白羊座 ♈</option>
                      <option value="金牛座 ♉">金牛座 ♉</option>
                      <option value="巨蟹座 ♋">巨蟹座 ♋</option>
                      <option value="狮子座 ♌">狮子座 ♌</option>
                      <option value="处女座 ♍">处女座 ♍</option>
                      <option value="天秤座 ♎">天秤座 ♎</option>
                      <option value="天蝎座 ♏">天蝎座 ♏</option>
                      <option value="射手座 ♐">射手座 ♐</option>
                      <option value="摩羯座 ♑">摩羯座 ♑</option>
                      <option value="水瓶座 ♒">水瓶座 ♒</option>
                      <option value="双鱼座 ♓">双鱼座 ♓</option>
                    </select>
                  </div>
                </div>

                {/* 5. City */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">城市 (City)</label>
                  <input
                    type="text"
                    value={editForm.city}
                    onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                    className="w-full bg-slate-50 border border-gray-100 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-brand-500"
                    placeholder="例如: 上海、北京"
                  />
                </div>

                {/* 6. Interest Tags Manager */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">管理兴趣标签</label>
                  <div className="flex flex-wrap gap-1.5 p-2 bg-slate-50 rounded-xl border border-gray-100">
                    {editForm.tags.map((tag, idx) => (
                      <span 
                        key={idx} 
                        className="text-[9px] bg-white text-brand-600 font-bold px-2 py-0.5 rounded-md border border-brand-100/30 flex items-center space-x-1"
                      >
                        <span>#{tag}</span>
                        <button 
                          onClick={() => handleRemoveTag(idx)} 
                          className="hover:text-red-500 font-normal shrink-0 text-[10px] cursor-pointer"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                    {editForm.tags.length === 0 && (
                      <span className="text-[10px] text-gray-400 italic">暂无标签，在下方添加</span>
                    )}
                  </div>
                  
                  {/* Tag adder row */}
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddTag())}
                      className="flex-1 bg-slate-50 border border-gray-100 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-brand-500"
                      placeholder="输入标签名 (如: 复古爱好者)"
                    />
                    <button
                      onClick={handleAddTag}
                      className="bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold text-xs px-4 rounded-xl transition-colors cursor-pointer border border-brand-200/40"
                    >
                      添加
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* 6. INTERACTIVE SHARE CARD MODAL OVERLAY (XIAOHONGSHU CARD) */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {showShareModal && (
          <div className="absolute inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowShareModal(false)}
              className="absolute inset-0 bg-black/65 backdrop-blur-xs cursor-pointer"
            />
            
            {/* Share Card Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-[28px] overflow-hidden w-full max-w-[290px] shadow-2xl relative z-10 border border-gray-100"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowShareModal(false)}
                className="absolute top-4 right-4 w-6 h-6 rounded-full bg-black/10 flex items-center justify-center text-gray-600 hover:bg-black/20 transition-all cursor-pointer z-20"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              {/* Design Banner Background */}
              <div className="h-28 bg-gradient-to-tr from-brand-600 to-emerald-500 p-4 relative text-left">
                <div className="absolute inset-0 bg-black/10" />
                <h3 className="text-white text-[13px] font-black tracking-wider uppercase font-sans">
                  Urban Wanderer Pass
                </h3>
                <p className="text-emerald-100 text-[8px] font-bold mt-0.5 tracking-widest uppercase">
                  城市漫步者专属名片
                </p>
                <div className="absolute bottom-3 left-4 bg-white/20 backdrop-blur-md px-2 py-0.5 rounded text-white text-[7px] font-black tracking-widest">
                  ID: {userProfile.redId}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 text-center space-y-4 relative">
                
                {/* Overlapping Avatar */}
                <div className="w-16 h-16 rounded-full p-1 bg-white shadow-md mx-auto -mt-13 relative z-10 overflow-hidden">
                  <img
                    src={userProfile.avatar}
                    alt=""
                    className="w-full h-full rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Nickname & Title */}
                <div className="space-y-1">
                  <h4 className="text-sm font-black text-gray-900 leading-tight">
                    {userProfile.username}
                  </h4>
                  <p className="text-[10px] text-brand-600 font-extrabold flex items-center justify-center space-x-1">
                    <MapPin className="w-2.5 h-2.5" />
                    <span>同频漫游基地 · {userProfile.city}</span>
                  </p>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-2.5 bg-slate-50 rounded-xl p-2 border border-gray-100 text-center">
                  <div>
                    <p className="text-[11px] font-black text-gray-800">{userProfile.followingCount}</p>
                    <p className="text-[8px] text-gray-400 font-bold mt-0.2">关注</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-black text-gray-800">3.2k</p>
                    <p className="text-[8px] text-gray-400 font-bold mt-0.2">粉丝</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-black text-gray-800">8.9w</p>
                    <p className="text-[8px] text-gray-400 font-bold mt-0.2">获赞/收藏</p>
                  </div>
                </div>

                {/* Slogan */}
                <div className="text-[9px] text-gray-500 italic font-medium px-2 leading-relaxed">
                  "记录北京和上海的100种慢调生活，收集每一个不期而遇的美好斜阳。🚶☕️"
                </div>

                {/* Simulated QR Code / Barcode (High-fidelity design detail) */}
                <div className="border-t border-dashed border-gray-200 pt-4 flex items-center justify-between px-2">
                  <div className="text-left space-y-0.5">
                    <span className="text-[8px] text-brand-600 font-black bg-brand-50 px-1.5 py-0.2 rounded-sm uppercase tracking-wide">
                      第 128 位漫步客
                    </span>
                    <p className="text-[8px] text-gray-400">扫码加入城市漫步交友派对</p>
                  </div>
                  {/* Mock elegant QR Code container */}
                  <div className="w-10 h-10 bg-slate-100 rounded-md border border-gray-200/50 p-1 flex items-center justify-center shadow-3xs">
                    {/* Simulated barcode graphic lines */}
                    <div className="grid grid-cols-4 gap-0.5 h-full w-full">
                      <div className="bg-neutral-800 h-full w-1 rounded-xs"></div>
                      <div className="bg-neutral-800 h-full w-1.5 rounded-xs"></div>
                      <div className="bg-neutral-800 h-full w-0.5 rounded-xs"></div>
                      <div className="bg-neutral-800 h-full w-2 rounded-xs"></div>
                    </div>
                  </div>
                </div>

                {/* Save action feedback button */}
                <button
                  id="btn-save-share-card"
                  onClick={() => {
                    alert("📷 卡片已成功保存至系统相册！快去分享到小红书/抖音，收获你的慢漫搭子吧！✨");
                    setShowShareModal(false);
                  }}
                  className="w-full bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-[10px] py-2 rounded-xl shadow-md shadow-brand-500/10 transition-colors cursor-pointer"
                >
                  保存专属漫游名片卡
                </button>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* 7. FOLLOWS (FOLLOWING/FOLLOWERS) BOTTOM SHEET LIST OVERLAY */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {showFollowsModal && (
          <div className="absolute inset-0 z-50 flex items-end justify-center">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFollowsModal(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
            />
            
            {/* Bottom Sheet */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-white rounded-t-[32px] w-full max-h-[70%] p-5 pb-8 shadow-2xl relative z-10 flex flex-col space-y-4 border-t border-gray-100"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-2 border-b border-gray-50">
                <span className="w-5" />
                <span className="text-xs font-black text-gray-900 font-sans">
                  {showFollowsModal === "following" ? "我的关注" : "粉丝列表"}
                </span>
                <button
                  onClick={() => setShowFollowsModal(null)}
                  className="text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* List Area */}
              <div className="flex-1 overflow-y-auto space-y-3.5 py-1 text-left">
                {simulatedFollows[showFollowsModal].map((person) => (
                  <div
                    key={person.id}
                    className="flex items-center justify-between border-b border-gray-50 pb-3"
                  >
                    <div className="flex items-center space-x-3">
                      <img
                        src={person.avatar}
                        alt={person.name}
                        className="w-10 h-10 rounded-full object-cover border border-gray-100 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0">
                        <h4 className="text-[11px] font-black text-gray-800 leading-tight">
                          {person.name}
                        </h4>
                        <p className="text-[9px] text-gray-400 mt-0.5 truncate max-w-[150px]">
                          {person.bio}
                        </p>
                      </div>
                    </div>

                    {/* Follow/Unfollow Button */}
                    <button
                      onClick={() => toggleFollow(showFollowsModal, person.id)}
                      className={`px-3 py-1 rounded-full text-[9px] font-black transition-all cursor-pointer ${
                        person.isFollowing
                          ? "bg-slate-100 text-gray-400 hover:bg-slate-200"
                          : "bg-brand-500 text-white hover:bg-brand-600 shadow-sm shadow-brand-500/10"
                      }`}
                    >
                      {person.isFollowing ? (
                        <span className="flex items-center space-x-0.5">
                          <Check className="w-2.5 h-2.5" />
                          <span>已关注</span>
                        </span>
                      ) : (
                        <span className="flex items-center space-x-0.5">
                          <Plus className="w-2.5 h-2.5" />
                          <span>关注</span>
                        </span>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
