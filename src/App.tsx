import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Compass,
  Smile,
  MapPin,
  MessageCircle,
  TrendingUp,
  Share2,
  Users,
  Tv,
  CheckCircle2,
  Heart,
  PlusCircle,
  HelpCircle,
  Layers,
  Map,
  BookOpen,
  ChevronLeft
} from "lucide-react";
import { Route, RoutePOI, SimulatedUser, ChatMessage, UserMoment } from "./types";
import MoodSelector from "./components/MoodSelector";
import InteractiveMap from "./components/InteractiveMap";
import POIPanel from "./components/POIPanel";
import SocialChat from "./components/SocialChat";
import PublishMoment from "./components/PublishMoment";
import PhotoCapture from "./components/PhotoCapture";
import RouteRecap from "./components/RouteRecap";
import RoutesTab from "./components/RoutesTab";
import WanderFeed from "./components/WanderFeed";
import ProfileView from "./components/ProfileView";
import RoutesList from "./components/RoutesList";

const initialMoments: UserMoment[] = [
  {
    id: "feed-user-1",
    username: "Mika 🌸",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    routeName: "安福路「梧桐影法式胶片慢行」",
    poiName: "RAC Bar & Coffee",
    mood: "法式复古 🍂",
    content: "走过了RAC Bar和话剧中心大红砖墙，捕捉到了完美的复古色系和斜光，上海的梧桐树下太浪漫了！风吹过来沙沙作响，坐在落地窗前，喝一杯热拿铁，整个人都静下来了。☕️ #梧桐区漫游 #每日OOTD",
    image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=400",
    likes: 128,
    commentsCount: 24,
    time: "1天前",
    hasLiked: false
  },
  {
    id: "feed-user-2",
    username: "Mika 🌸",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    routeName: "前门胡同「老瓦片与夕阳慢调之旅」",
    poiName: "Berry Beans",
    mood: "日系轻复古 🍃",
    content: "当下午的夕阳铺在四合院的灰色老瓦片上，屋顶瞬间成了金黄色，听着天空中传来的鸽哨，整个人都被治愈了。真的，生活在别处，浪漫在街头。📸 #北京胡同 #落日飞车",
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=400",
    likes: 245,
    commentsCount: 38,
    time: "3天前",
    hasLiked: true
  },
  {
    id: "feed-1",
    username: "麦子 (Mindy)",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
    routeName: "鼓楼与胡同的「慢调治愈之旅」",
    poiName: "Berry Beans",
    mood: "想治愈 🌸",
    content: "下午成功爬上了Berry Beans的四合院小露台！北京瓦片上铺满了金黄的夕阳，听着鸽哨划过天空，整个人瞬间被治愈了。真的，生活在别处，浪漫在街头。📸",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=400",
    likes: 84,
    commentsCount: 12,
    time: "2小时前"
  },
  {
    id: "feed-2",
    username: "林一 (Eli)",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    routeName: "安福路「梧桐树下的灵感漫步」",
    poiName: "RAC Bar & Coffee",
    mood: "想找灵感 💡",
    content: "今日在安福路收集色彩和光线灵感。RAC的小院子依然是全上海最具法国街头感的地方。随便按几张都像海报，在来往人群里，捕捉到了三种不期而遇的颜色碰撞。🎨",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400",
    likes: 56,
    commentsCount: 4,
    time: "4小时前"
  }
];

export default function App() {
  // App states
  const [currentScreen, setCurrentScreen] = useState<"mood" | "explore" | "chat" | "camera" | "publish" | "routes-list" | "publish-success" | "route-recap">("mood");
  const [currentTab, setCurrentTab] = useState<"route" | "feed">("route");
  const [activeTab, setActiveTab] = useState<"home" | "routes" | "profile">("home");
  
  const [selectedCity, setSelectedCity] = useState("上海");
  const [selectedStyle, setSelectedStyle] = useState("法式复古");
  const [selectedRate, setSelectedRate] = useState("85%");
  
  const [generatedRoute, setGeneratedRoute] = useState<Route | null>(null);
  const [currentPOIIndex, setCurrentPOIIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [capsuleLabel, setCapsuleLabel] = useState<string>("");

  // Social & Posting States
  const [activeChatUser, setActiveChatUser] = useState<SimulatedUser | null>(null);
  const [chats, setChats] = useState<Record<string, ChatMessage[]>>({});
  const [isReplying, setIsReplying] = useState(false);
  const [moments, setMoments] = useState<UserMoment[]>(initialMoments);
  const [isMapExpanded, setIsMapExpanded] = useState(false);
  const [walkProgress, setWalkProgress] = useState(0);
  const [isRouteStarted, setIsRouteStarted] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState("");
  const [completedPOIIds, setCompletedPOIIds] = useState<string[]>([]);
  const [routeRecords, setRouteRecords] = useState<Array<{ poiName: string; imageUrl: string; content: string }>>([]);

  // User Profile State (Xiaohongshu & Douyin RED style)
  const [userProfile, setUserProfile] = useState({
    username: "Mika 🌸",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    coverImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600",
    redId: "mika_wanderer",
    bio: "记录北京和上海的100种慢调生活，用镜头收集有温度的日常。☕️",
    gender: "female",
    age: 23,
    constellation: "双子座 ♊",
    city: "上海",
    tags: ["摄影博主", "城市漫游者", "咖啡控"],
    followingCount: 148,
    followersCount: 3180,
  });

  // Pop-up Selector modal states
  const [showRouteModal, setShowRouteModal] = useState(false);
  const [pendingStyle, setPendingStyle] = useState("法式复古");
  const [pendingRate, setPendingRate] = useState("85%");
  const [pendingCity, setPendingCity] = useState("上海");
  const [selectedDistance, setSelectedDistance] = useState<"near" | "medium" | "far">("medium");
  const [selectedBudget, setSelectedBudget] = useState<"low" | "medium" | "high">("medium");
  const [exploreSource, setExploreSource] = useState<"mood" | "routes-list">("mood");

  // Open Route list full-page screen instead of overlay popups
  const handleGenerateClick = (style: string, rate: string, city: string, isDirect?: boolean, label?: string) => {
    setPendingStyle(style);
    setPendingRate(rate);
    setPendingCity(city);
    setCapsuleLabel(label || "");
    setSelectedDistance("medium");
    setSelectedBudget("medium");
    if (isDirect) {
      setExploreSource("mood");
      handleGenerateRoute(style, rate, city);
    } else {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setCurrentScreen("routes-list");
      }, 2200);
    }
  };

  // Handle route generation from server endpoint
  const handleGenerateRoute = async (
    style: string,
    rate: string,
    city: string,
    customRouteName?: string,
    distance?: "near" | "medium" | "far",
    budget?: "low" | "medium" | "high"
  ) => {
    setIsLoading(true);
    setSelectedStyle(style);
    setSelectedRate(rate);
    setSelectedCity(city);
    
    try {
      const response = await fetch("/api/generate-route", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          style,
          rate,
          city,
          distance,
          budget
        })
      });
      const data = await response.json();
      
      // Override routeName if customRouteName is provided
      if (customRouteName && data) {
        data.routeName = customRouteName;
      }
      
      setGeneratedRoute(data);
      setCurrentPOIIndex(0);
      setWalkProgress(0);
      setIsRouteStarted(false);
      setCompletedPOIIds([]);
      setRouteRecords([]);
      setCapturedPhoto("");
      setIsMapExpanded(false);
      setCurrentScreen("explore");
      setCurrentTab("route");
    } catch (err) {
      console.error("Failed to generate route:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Generate 3 custom route options based on city, style, distance, and budget
  const getRouteOptions = (city: string, style: string, distance: "near" | "medium" | "far", budget: "low" | "medium" | "high") => {
    const distanceMeta = {
      near: { label: "近距离", dist: "1.2km", time: "35分钟" },
      medium: { label: "中距离", dist: "2.4km", time: "1.1小时" },
      far: { label: "远距离", dist: "4.1km", time: "2.3小时" }
    }[distance] || { label: "中距离", dist: "2.4km", time: "1.1小时" };

    const budgetMeta = {
      low: { spend: "¥0 - ¥20" },
      medium: { spend: "¥40 - ¥80" },
      high: { spend: "¥120 - ¥200" }
    }[budget] || { spend: "¥40 - ¥80" };

    if (city === "上海") {
      return [
        {
          id: "route-opt-1",
          name: `安福路「经典法式复古电影感路线」`,
          desc: `墨绿树影与海派红砖交织，法式风衣或日常大衣的最佳画报级舞台。`,
          spots: "RAC Bar → 话剧中心红砖墙 → Sunflour落地窗",
          distance: distanceMeta.dist,
          time: distanceMeta.time,
          spend: budgetMeta.spend,
          rating: "⭐⭐⭐⭐⭐",
          highlight: "RAC墨绿吧台、经典戏剧海报墙"
        },
        {
          id: "route-opt-2",
          name: `乌鲁木齐中路「极简现代硬朗清水工业线」`,
          desc: `大面积水泥灰、不锈钢折角与几何建筑空间，黑白色系穿搭的高冷秀场。`,
          spots: "多云书院旋转楼梯 → M Stand工业店 → PLUSONE艺术馆",
          distance: (parseFloat(distanceMeta.dist) * 0.9).toFixed(1) + "km",
          time: distanceMeta.time,
          spend: budgetMeta.spend,
          rating: "⭐⭐⭐⭐",
          highlight: "黑白纸艺楼梯、清水不锈钢极简门头"
        },
        {
          id: "route-opt-3",
          name: `巨鹿路「五彩撞色波普多巴胺元气线」`,
          desc: `马卡龙粉、明黄与趣味市集橱窗，用撞色拯救单调主页的极佳多巴胺路线。`,
          spots: "758创意涂鸦墙 → 758趣味创意橱窗 → 手作复古市集",
          distance: (parseFloat(distanceMeta.dist) * 1.1).toFixed(1) + "km",
          time: (parseFloat(distanceMeta.time) * 1.1).toFixed(1) + (distanceMeta.time.includes("分钟") ? "分钟" : "小时"),
          spend: budgetMeta.spend,
          rating: "⭐⭐⭐⭐⭐",
          highlight: "高饱和拼接涂鸦、波普黄色公仔橱窗"
        }
      ];
    } else {
      return [
        {
          id: "route-opt-1",
          name: `前门朱家胡同「日系温情瓦片夕阳路线」`,
          desc: `老北京青砖胡同遇上暖光斜阳，燕麦色或纯白棉麻温情故事首选。`,
          spots: "Berry Beans二楼露台 → 老四合院原木门 → 槐树逆光小道",
          distance: distanceMeta.dist,
          time: distanceMeta.time,
          spend: budgetMeta.spend,
          rating: "⭐⭐⭐⭐⭐",
          highlight: "屋顶灰色老瓦片、夕阳斜照发丝光影"
        },
        {
          id: "route-opt-2",
          name: `三里屯「前卫机能潮酷暗黑不锈钢线」`,
          desc: `太空银镜面不锈钢弧墙与科技冷蓝LED霓虹，前卫皮衣或机能风的梦幻舞台。`,
          spots: "太空金属外墙 → CADAAVRE概念店 → SODA Cafe不锈钢吧",
          distance: (parseFloat(distanceMeta.dist) * 0.9).toFixed(1) + "km",
          time: distanceMeta.time,
          spend: budgetMeta.spend,
          rating: "⭐⭐⭐⭐",
          highlight: "弧面金属冷蓝霓虹、折射镜面走廊"
        },
        {
          id: "route-opt-3",
          name: `鼓楼东大街「慢调红墙复古胶片扫街线」`,
          desc: `庄重红墙与胡同旧书铺、落日码头，充满旧时代颗粒质感的人文路线。`,
          spots: "鼓楼咖啡观景台 → 烟袋斜街旧书铺 → 什刹海码头落日",
          distance: (parseFloat(distanceMeta.dist) * 1.1).toFixed(1) + "km",
          time: (parseFloat(distanceMeta.time) * 1.1).toFixed(1) + (distanceMeta.time.includes("分钟") ? "分钟" : "小时"),
          spend: budgetMeta.spend,
          rating: "⭐⭐⭐⭐⭐",
          highlight: "鼓楼古老红墙、什刹海金色波光码头"
        }
      ];
    }
  };

  // Chat message sending simulation
  const handleSendChatMessage = (text: string) => {
    if (!activeChatUser) return;
    
    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: "user",
      senderName: "我 (Me)",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150",
      text,
      timestamp: new Date()
    };

    const userChats = chats[activeChatUser.uid] || [];
    const updatedChats = [...userChats, userMessage];
    
    setChats(prev => ({
      ...prev,
      [activeChatUser.uid]: updatedChats
    }));

    // Trigger simulated smart reply from the wanderer partner
    setIsReplying(true);
    
    setTimeout(() => {
      const companionReply: ChatMessage = {
        id: `reply-${Date.now()}`,
        senderId: activeChatUser.uid,
        senderName: activeChatUser.username,
        avatar: activeChatUser.avatar,
        text: getRandomCompanionReply(activeChatUser.username, text, selectedStyle),
        timestamp: new Date()
      };
      
      setChats(prev => ({
        ...prev,
        [activeChatUser.uid]: [...updatedChats, companionReply]
      }));
      setIsReplying(false);
    }, 1500);
  };

  // Helper to generate engaging contextual replies
  const getRandomCompanionReply = (name: string, userText: string, mood: string) => {
    const replies = [
      `哇，你说得太对了！我也觉得在这个角落里听音乐/喝咖啡特别放松。看来我们在「${mood}」这方面很有默契！`,
      `哈哈，我也在这个位置坐了一阵子了，正巧在纠结拍出来照片的对比度。你下午还有计划去其他点打卡吗？`,
      `嗨！真的很有默契！我正在看安福路的绿叶光影，你穿的那件衣服和这个背景超级搭！等一下要不要顺路去旁边的买手店逛逛？`,
      `下午好呀。北京这边的晚风已经开始凉了，Berry Beans的屋顶是我常来躲避喧嚣的地方。你今天也是一个人漫游过来的吗？`,
      `哈喽哈喽！对的，这家店真的很适合找创意灵感，氛围感非常棒。要不一会儿顺着下一个路标，我们同行走一段？`
    ];
    return replies[Math.floor(Math.random() * replies.length)];
  };

  // Handle local user liking moments
  const handleLikeMoment = (momentId: string) => {
    setMoments(prev => prev.map(m => {
      if (m.id === momentId) {
        const alreadyLiked = m.hasLiked;
        return {
          ...m,
          likes: alreadyLiked ? m.likes - 1 : m.likes + 1,
          hasLiked: !alreadyLiked
        };
      }
      return m;
    }));
  };

  // Handle publishing user moments
  const handlePublishMoment = (content: string, imageUrl: string) => {
    const currentPOI = generatedRoute?.pois[currentPOIIndex];
    const newMoment: UserMoment = {
      id: `user-post-${Date.now()}`,
      username: userProfile.username,
      avatar: userProfile.avatar,
      routeName: generatedRoute?.routeName || "城市探索路线",
      poiName: currentPOI?.name,
      mood: `${selectedStyle} 🍃`,
      content,
      image: imageUrl,
      likes: 1,
      commentsCount: 0,
      time: "刚刚",
      hasLiked: true
    };

    if (currentPOI) {
      const nextCompletedIds = Array.from(new Set([...completedPOIIds, currentPOI.id]));
      const nextRecords = [
        ...routeRecords.filter((record) => record.poiName !== currentPOI.name),
        {
          poiName: currentPOI.name,
          imageUrl,
          content
        }
      ];

      setCompletedPOIIds(nextCompletedIds);
      setRouteRecords(nextRecords);
      setMoments(prev => [newMoment, ...prev]);

      setCurrentScreen("publish-success");
      return;
    }

    setMoments(prev => [newMoment, ...prev]);
    setCurrentScreen("publish-success");
  };

  const handlePublishRouteRecap = () => {
    if (!generatedRoute) return;

    const recapMoment: UserMoment = {
      id: `route-recap-${Date.now()}`,
      username: userProfile.username,
      avatar: userProfile.avatar,
      routeName: generatedRoute.routeName,
      mood: `${selectedStyle} 路线复盘`,
      content: `完成了「${generatedRoute.routeName}」整条路线，打卡 ${generatedRoute.pois.length} 个出片点：${generatedRoute.pois.map((poi) => poi.name).join("、")}。AI 已根据我的照片和记录整理成路线复盘，适合想完整走一遍的朋友收藏。`,
      image: routeRecords[0]?.imageUrl || capturedPhoto,
      likes: 1,
      commentsCount: 0,
      time: "刚刚",
      hasLiked: true
    };

    setMoments(prev => [recapMoment, ...prev]);
  };

  const handleExploreMoreRoutes = () => {
    setCurrentScreen("mood");
    setActiveTab("routes");
    setCurrentTab("route");
    setIsRouteStarted(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row font-sans text-gray-800">
      
      {/* LEFT SIDE: PRODUCT MANAGER PORTFOLIO & CONCEPT SLIDES */}
      <div className="w-full md:w-3/5 p-6 md:p-10 overflow-y-auto flex flex-col justify-between border-r border-slate-200 bg-white">
        
        {/* Pitch header */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2.5">
            <span className="bg-brand-500 text-white p-2 rounded-xl">
              <Compass className="w-6 h-6 animate-pulse" />
            </span>
            <div>
              <h1 className="text-2xl font-display font-extrabold text-gray-900 tracking-tight">
                城市探索社交方案产品演示
              </h1>
              <p className="text-xs text-brand-600 font-bold tracking-wider uppercase">
                边走边逛边发帖 · 兴趣有温度交友
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-600 leading-relaxed max-w-2xl">
            你是一名资深互联网产品经理兼体验设计专家，围绕<strong>「边走边逛边发帖还能兴趣交友」</strong>这一主题，设计的一个面向年轻用户的城市探索型产品功能方案。
          </p>
        </div>

        {/* Product Scheme Tabs / Accordion detail (Beautifully Scannable Layout) */}
        <div className="my-8 space-y-6 max-w-3xl">
          
          {/* Card 1: Positioning */}
          <div className="border border-slate-100 rounded-2xl p-5 bg-slate-50/50 hover:bg-slate-50 transition-colors">
            <div className="flex items-start space-x-3">
              <div className="bg-brand-100 text-brand-600 p-2 rounded-xl shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-gray-900">一、核心产品定位与目标用户</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  <strong>定位：</strong>基于「今日心情 + 可接受距离」，利用 AI 大模型自动生成一逛、可拍、可发帖的轻社交探索路线。
                  <br />
                  <strong>目标用户：</strong>18-30 岁的年轻群体、城市新移民、街区探秘者、独立审美青年（i人寻求无负担社交，o人寻求奇妙新邂逅）。
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Interactive Loops */}
          <div className="border border-slate-100 rounded-2xl p-5 bg-slate-50/50 hover:bg-slate-50 transition-colors">
            <div className="flex items-start space-x-3">
              <div className="bg-amber-100 text-amber-700 p-2 rounded-xl shrink-0">
                <Layers className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-gray-900">二、完整用户体验链路 (6步闭环)</h3>
                <ol className="text-xs text-gray-500 space-y-1.5 list-decimal list-inside leading-relaxed mt-1">
                  <li><strong>首页选心情：</strong>在右侧模拟器，选择今日偏好状态（如“想治愈”或“想找灵感”）。</li>
                  <li><strong>路线自动规划：</strong>后端实时连线大模型，一键生成契合今日氛围的主题 POI 精致游逛顺序。</li>
                  <li><strong>交互地图漫游：</strong>点击【开启今日漫游】，按住 <strong>[Play]</strong> 按钮模拟行走，并在节点触发到店通知。</li>
                  <li><strong>查看打卡秘籍：</strong>点开 POI 看大片黄金机位、最出片拍照角度、以及精选发帖关键词。</li>
                  <li><strong>同频兴趣破冰：</strong>浏览附近同样路线的真实在线用户，点击一键破冰快捷聊天。</li>
                  <li><strong>一键发帖传播：</strong>一键套用精心生成的氛围图文，将内容发布到漫游广场。</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Card 3: Algorithm */}
          <div className="border border-slate-100 rounded-2xl p-5 bg-slate-50/50 hover:bg-slate-50 transition-colors">
            <div className="flex items-start space-x-3">
              <div className="bg-emerald-100 text-emerald-700 p-2 rounded-xl shrink-0">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-gray-900">三、内容组织逻辑与推荐算法思路</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  <strong>组合感知：</strong>系统并非调用生硬的名胜古迹，而是将「心情标签」与「青年生活消费（美学书店、复古买手店、微醺酒馆、屋顶露台）」映射，匹配最适宜出发的时间段（如“下午茶时光”或“华灯初上”）。
                  <br />
                  <strong>同好推荐算法：</strong>路线不单是路径，更是同好相交的重合网。算法基于“同走一条路线，拥有相同心情频率”提升临时群体的亲切感。
                </p>
              </div>
            </div>
          </div>

          {/* Card 4: Product Value */}
          <div className="border border-slate-100 rounded-2xl p-5 bg-slate-50/50 hover:bg-slate-50 transition-colors">
            <div className="flex items-start space-x-3">
              <div className="bg-indigo-100 text-indigo-700 p-2 rounded-xl shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-gray-900">四、兴趣交友与发帖机制两大利器</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  <strong>极低门槛社交：</strong>首创“同路人匹配/一键快捷破冰”机制。省去长句寒暄，围绕“我想在那个露台拍照”或“求拼桌”瞬时破冰，实名同频、安全靠谱。
                  <br />
                  <strong>一键发布草稿：</strong>路线与文案天然具备高感官，AI 结合地标、路线名与心情，为用户一键润色出自带青年生活格调的胶片感图文，点击发布后同步到对应地点灵感。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Credit */}
        <div className="pt-6 border-t border-slate-100 flex items-center justify-between text-xs text-gray-400">
          <span>Urban Wanderer Applet Prototype v1.2</span>
          <span>Google AI Studio Build</span>
        </div>
      </div>

      {/* RIGHT SIDE: SMARTPHONE DEVICE SIMULATOR IN ACTION */}
      <div className="w-full md:w-2/5 flex items-center justify-center p-4 md:p-6 bg-slate-100 relative min-h-[600px]">
        
        {/* Outer Phone Frame */}
        <div className="relative w-full max-w-[390px] h-[780px] bg-black rounded-[52px] p-3 border-4 border-slate-800 shadow-2xl mobile-frame-glow flex flex-col">
          
          {/* Phone Ear Speaker and Camera Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-7 w-32 bg-black rounded-b-2xl z-50 flex items-center justify-center">
            <div className="w-12 h-1 bg-neutral-800 rounded-full mb-1.5" />
            <div className="w-2.5 h-2.5 bg-neutral-900 rounded-full absolute right-6 top-1.5" />
          </div>

          {/* Phone Screen Container */}
          <div className="flex-1 w-full h-full rounded-[44px] overflow-hidden bg-white relative flex flex-col border border-neutral-900 select-none">
            
            {/* Status bar offset spacer */}
            <div className="h-7 bg-white shrink-0" />

            {/* Simulated App Router / Screen switcher */}
            <div className="flex-1 overflow-hidden relative flex flex-col">
              <AnimatePresence mode="wait">
                
                {/* 1. Main Tab Navigation Container */}
                {currentScreen === "mood" && (
                  <motion.div
                    key="screen-tab-container"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col bg-[#f8f7fa]"
                  >
                    {/* Active Tab Screen */}
                    <div className="flex-1 overflow-hidden relative">
                      <AnimatePresence mode="wait">
                        {activeTab === "home" && (
                          <motion.div
                            key="tab-home"
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="absolute inset-0"
                          >
                            <MoodSelector onGenerate={handleGenerateClick} isLoading={isLoading} />
                          </motion.div>
                        )}

                        {activeTab === "routes" && (
                          <motion.div
                            key="tab-routes"
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="absolute inset-0"
                          >
                            <RoutesTab
                              onBackToHome={() => setActiveTab("home")}
                              onSelectRoute={(style, rate, city, routeName) => {
                                handleGenerateRoute(style, rate, city, routeName);
                              }}
                            />
                          </motion.div>
                        )}

                        {activeTab === "profile" && (
                          <motion.div
                            key="tab-profile"
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="absolute inset-0"
                          >
                            <ProfileView 
                              onBackToHome={() => setActiveTab("home")}
                              moments={moments}
                              onLikeMoment={handleLikeMoment}
                              userProfile={userProfile}
                              onUpdateProfile={(updated) => setUserProfile(prev => ({ ...prev, ...updated }))}
                              onLoadSavedRoute={(style, rate, city, routeName) => {
                                handleGenerateRoute(style, rate, city, routeName);
                              }}
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Bottom Sticky Tab Bar */}
                    <div className="bg-white border-t border-gray-100 py-1.5 px-6 flex justify-around items-center shrink-0 shadow-md z-30">
                      <button
                        id="btn-tab-home"
                        onClick={() => setActiveTab("home")}
                        className={`flex flex-col items-center space-y-0.5 transition-all cursor-pointer ${
                          activeTab === "home" ? "text-brand-500 font-bold" : "text-gray-400 hover:text-gray-600"
                        }`}
                      >
                        <Compass className="w-4.5 h-4.5" />
                        <span className="text-[9px]">首页</span>
                      </button>

                      <button
                        id="btn-tab-routes"
                        onClick={() => setActiveTab("routes")}
                        className={`flex flex-col items-center space-y-0.5 transition-all cursor-pointer ${
                          activeTab === "routes" ? "text-brand-500 font-bold" : "text-gray-400 hover:text-gray-600"
                        }`}
                      >
                        <Map className="w-4.5 h-4.5" />
                        <span className="text-[9px]">路线</span>
                      </button>

                      <button
                        id="btn-tab-profile"
                        onClick={() => setActiveTab("profile")}
                        className={`flex flex-col items-center space-y-0.5 transition-all cursor-pointer ${
                          activeTab === "profile" ? "text-brand-500 font-bold" : "text-gray-400 hover:text-gray-600"
                        }`}
                      >
                        <Smile className="w-4.5 h-4.5" />
                        <span className="text-[9px]">我的</span>
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* 2. Main Explore Dashboard with map and panel */}
                {currentScreen === "explore" && generatedRoute && (
                  <motion.div
                    key="screen-explore"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 flex flex-col bg-slate-50"
                  >
                    {/* Top Header with Back button and Route Title & stats */}
                    <div className="bg-white border-b border-gray-100 px-4 py-3 shrink-0 z-10 flex items-center justify-between shadow-3xs">
                      <div className="flex items-center space-x-2 min-w-0">
                        {/* Back Button */}
                        <button
                          id="btn-explore-back"
                          onClick={() => {
                            if (exploreSource === "routes-list") {
                              setCurrentScreen("routes-list");
                            } else {
                              setCurrentScreen("mood");
                              setActiveTab("home");
                            }
                          }}
                          className="p-1.5 hover:bg-slate-50 rounded-lg transition-all text-gray-500 cursor-pointer shrink-0"
                        >
                          <ChevronLeft className="w-5 h-5 text-gray-700" />
                        </button>
                        
                        <div className="min-w-0 flex flex-col justify-center">
                          <h2 className="text-xs font-black text-gray-800 truncate max-w-[190px] sm:max-w-[240px] leading-tight">
                            {generatedRoute.routeName}
                          </h2>
                          <div className="flex items-center space-x-1.5 mt-0.5 text-[8.5px] font-bold">
                            {isRouteStarted ? (
                              <>
                                <span className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-pulse" />
                                <span className="text-brand-600">进行中 · 实时进度 {Math.round(walkProgress)}%</span>
                              </>
                            ) : (
                              <>
                                <span className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
                                <span className="text-gray-400">路线未开始</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="text-[11px] font-black text-gray-800">
                          {generatedRoute.totalDistance?.replace(/[\u4e00-\u9fa5]/g, "").split(/\s+/)[0].trim()} · {generatedRoute.duration?.replace(/小时/g, "h").replace(/分钟/g, "m").replace(/[\u4e00-\u9fa5]/g, "").split(/\s+/)[0].trim()}
                        </div>
                        <p className="text-[9px] text-gray-400 mt-0.5">适合：{generatedRoute.bestTime}</p>
                      </div>
                    </div>

                    {/* Content switcher */}
                    <div className="flex-1 overflow-hidden relative">
                      {currentTab === "route" ? (
                        <div className="absolute inset-0 flex flex-col">
                          {/* Map area (Dynamic size based on expansion) */}
                          <div className={`transition-all duration-300 relative ${
                            isMapExpanded ? "h-full flex-1" : "h-[32%] min-h-[125px]"
                          }`}>
                            <InteractiveMap
                              route={generatedRoute}
                              currentPOIIndex={currentPOIIndex}
                              onSelectPOI={(idx) => setCurrentPOIIndex(idx)}
                              onCheckIn={(poi) => {
                                setCapturedPhoto("");
                                setCurrentScreen("camera");
                              }}
                              onChatWithUser={(user) => {
                                setActiveChatUser(user);
                                setCurrentScreen("chat");
                              }}
                              isMapExpanded={isMapExpanded}
                              setIsMapExpanded={setIsMapExpanded}
                              onResetMood={() => {
                                setCurrentScreen("mood");
                                setActiveTab("home");
                              }}
                              walkProgress={walkProgress}
                              setWalkProgress={setWalkProgress}
                              isRouteStarted={isRouteStarted}
                              onStartRoute={() => setIsRouteStarted(true)}
                            />
                          </div>
                          
                          {/* Lower details sliding panel (Collapses when map is expanded) */}
                          <div className={`transition-all duration-300 bg-white border-t border-gray-200 overflow-hidden ${
                            isMapExpanded ? "h-0 border-t-0" : "h-[68%]"
                          }`}>
                            <POIPanel
                              poi={generatedRoute.pois[currentPOIIndex]}
                              poiIndex={currentPOIIndex}
                              onCheckIn={(poi) => {
                                setCapturedPhoto("");
                                setCurrentScreen("camera");
                              }}
                              onPostMoment={(poi) => {
                                setCapturedPhoto("");
                                setCurrentScreen("publish");
                              }}
                              onChatWithUser={(user) => {
                                setActiveChatUser(user);
                                setCurrentScreen("chat");
                              }}
                              isRouteStarted={isRouteStarted}
                              onStartRoute={() => setIsRouteStarted(true)}
                            />
                          </div>
                        </div>
                      ) : (
                        <WanderFeed
                          moments={moments}
                          onLikeMoment={handleLikeMoment}
                          onChatWithUser={(user) => {
                            setActiveChatUser(user);
                            setCurrentScreen("chat");
                          }}
                        />
                      )}
                    </div>
                  </motion.div>
                )}

                {/* 3. Social Conversational Dialog Box */}
                {currentScreen === "chat" && activeChatUser && (
                  <motion.div
                    key="screen-chat"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 30 }}
                    className="absolute inset-0"
                  >
                    <SocialChat
                      user={activeChatUser}
                      onBack={() => setCurrentScreen("explore")}
                      onSendMessage={handleSendChatMessage}
                      chatHistory={chats[activeChatUser.uid] || []}
                      isReplying={isReplying}
                    />
                  </motion.div>
                )}

                {/* 4. Photo Capture Screen */}
                {currentScreen === "camera" && generatedRoute && (
                  <motion.div
                    key="screen-camera"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 30 }}
                    className="absolute inset-0"
                  >
                    <PhotoCapture
                      route={generatedRoute}
                      poi={generatedRoute.pois[currentPOIIndex]}
                      onBack={() => setCurrentScreen("explore")}
                      onCaptured={(imageUrl) => {
                        setCapturedPhoto(imageUrl);
                        setCurrentScreen("publish");
                      }}
                    />
                  </motion.div>
                )}

                {/* 4. Compose / Edit Posting Moment */}
                {currentScreen === "publish" && generatedRoute && (
                  <motion.div
                    key="screen-publish"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    className="absolute inset-0"
                  >
                    <PublishMoment
                      route={generatedRoute}
                      poi={generatedRoute.pois[currentPOIIndex]}
                      mood={selectedStyle}
                      initialPhoto={capturedPhoto}
                      onBack={() => setCurrentScreen("explore")}
                      onPublish={handlePublishMoment}
                    />
                  </motion.div>
                )}

                {/* 5. Publish Success Intermediary Screen */}
                {currentScreen === "publish-success" && generatedRoute && (
                  <motion.div
                    key="screen-publish-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 bg-slate-50 flex flex-col overflow-hidden"
                  >
                    <div className="bg-white border-b border-gray-100 p-4 flex items-center justify-center shadow-xs shrink-0 relative">
                      <button
                        onClick={() => setCurrentScreen("explore")}
                        className="absolute left-4 p-1.5 rounded-lg hover:bg-slate-50 text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
                        aria-label="返回上一个页面"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <span className="text-sm font-black text-gray-800">发布结果</span>
                    </div>

                    <div className="space-y-4 flex-1 flex flex-col justify-start p-4 pt-5 overflow-y-auto">
                      
                      {/* 1. 发布成功提示 (Publish Success Notice) */}
                      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm text-center space-y-3 flex flex-col items-center">
                        <div className="w-11 h-11 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 shadow-xs">
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-xs font-black text-gray-800">发布成功</h3>
                          <p className="text-[10px] text-gray-500 leading-relaxed px-1">
                            你的内容已发布成功，其他同频小伙伴也可以在这个打卡点看见你的分享啦！
                          </p>
                        </div>

                        {/* Miniature Preview Card of what was posted */}
                        {moments.length > 0 && (
                          <div className="w-full bg-slate-50 rounded-xl p-2.5 border border-gray-100 text-left flex items-start space-x-2.5">
                            {moments[0].image && (
                              <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-slate-200">
                                <img
                                  src={moments[0].image}
                                  alt="posted capture"
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                            )}
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold text-gray-700 truncate max-w-[80px]">我 (Me)</span>
                                <span className="text-[8px] text-brand-500 font-semibold bg-brand-50 px-1.5 py-0.2 rounded">
                                  {moments[0].mood}
                                </span>
                              </div>
                              <p className="text-[9px] text-gray-400 mt-0.5 font-medium truncate">
                                📍 {moments[0].poiName || "打卡点"}
                              </p>
                              <p className="text-[9px] text-gray-500 mt-1 line-clamp-1 italic">
                                "{moments[0].content}"
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {currentPOIIndex >= generatedRoute.pois.length - 1 ? (
                        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-3">
                          <div className="flex items-center space-x-1.5">
                            <span className="bg-emerald-50 text-emerald-600 p-1.5 rounded-lg">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            </span>
                            <span className="text-[11px] font-extrabold text-gray-700 uppercase tracking-wider">
                              路线已全部打卡完毕
                            </span>
                          </div>

                          <p className="text-[10px] text-gray-500 leading-relaxed">
                            你已经完成这条路线的全部拍照记录，AI 已根据你的照片和内容自动生成路线复盘，可以查看本次的路线复盘。
                          </p>

                          <div className="grid grid-cols-3 gap-2">
                            {generatedRoute.pois.map((poi, idx) => {
                              const record = routeRecords.find((item) => item.poiName === poi.name);
                              const fallbackPhotos = [
                                "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=400",
                                "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400",
                                "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=400"
                              ];
                              const feeling = (record?.content || `记录下 ${poi.bestPhotoSpot}，这一站很有记忆点。`)
                                .replace(/^["“]|["”]$/g, "")
                                .split(/[。！？\n]/)[0];

                              return (
                                <div key={poi.id} className="bg-slate-50 rounded-xl overflow-hidden border border-gray-100">
                                  <div className="relative h-16 bg-slate-200">
                                    <img
                                      src={record?.imageUrl || fallbackPhotos[idx % fallbackPhotos.length]}
                                      alt={poi.name}
                                      className="w-full h-full object-cover"
                                      referrerPolicy="no-referrer"
                                    />
                                    <span className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-black/55 text-white text-[8px] font-black flex items-center justify-center">
                                      {idx + 1}
                                    </span>
                                  </div>
                                  <div className="p-1.5 space-y-0.5">
                                    <p className="text-[8px] font-black text-gray-800 truncate">{poi.name}</p>
                                    <p className="text-[8px] text-gray-500 leading-tight line-clamp-2">{feeling}</p>
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          <button
                            id="btn-view-route-recap"
                            onClick={() => setCurrentScreen("route-recap")}
                            className="w-full bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-extrabold text-[11px] py-2.5 rounded-xl flex items-center justify-center space-x-1 transition-all shadow-md shadow-brand-500/10 cursor-pointer"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-amber-200 animate-pulse" />
                            <span>查看详情</span>
                          </button>
                        </div>
                      ) : (
                        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-3">
                          <div className="flex items-center space-x-1.5">
                            <span className="bg-brand-50 text-brand-600 p-1.5 rounded-lg">
                              <MapPin className="w-3.5 h-3.5" />
                            </span>
                            <span className="text-[11px] font-extrabold text-gray-700 uppercase tracking-wider">
                              前往下一个打卡点
                            </span>
                          </div>
                          
                          <p className="text-[10px] text-gray-500 leading-relaxed">
                            当前站点：<span className="font-bold text-gray-700">{generatedRoute.pois[currentPOIIndex]?.name}</span>
                            <br />
                            下个站点：<span className="font-bold text-brand-600">
                              {generatedRoute.pois[currentPOIIndex + 1]?.name}
                            </span>
                          </p>

                          <button
                            id="btn-go-next-poi"
                            onClick={() => {
                              const targetIdx = Math.min(currentPOIIndex + 1, generatedRoute.pois.length - 1);
                              setCurrentPOIIndex(targetIdx);
                              setIsMapExpanded(false);
                              setCurrentScreen("explore");
                              setCurrentTab("route");
                            }}
                            className="w-full bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-extrabold text-[11px] py-2.5 rounded-xl flex items-center justify-center space-x-1 transition-all shadow-md shadow-brand-500/10 cursor-pointer"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-amber-200 animate-pulse" />
                            <span>一键解锁下一个打卡点 🚶</span>
                          </button>
                        </div>
                      )}

                      {/* 3. 看看其他人的分享 (Check out other people's shares) */}
                      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-3">
                        <div className="flex items-center space-x-1.5">
                          <span className="bg-amber-50 text-amber-600 p-1.5 rounded-lg">
                            <Users className="w-3.5 h-3.5" />
                          </span>
                          <span className="text-[11px] font-extrabold text-gray-700 uppercase tracking-wider">
                            看看其他人的分享
                          </span>
                        </div>
                        
                        <p className="text-[10px] text-gray-500 leading-relaxed">
                          同一时刻，还有许多同频小伙伴也在附近漫步，看看他们刚刚拍到了什么。
                        </p>

                        <div className="space-y-2">
                          {moments.slice(1, 4).map((moment) => (
                            <div
                              key={moment.id}
                              className="bg-slate-50 rounded-xl p-2.5 border border-gray-100 flex items-start space-x-2.5"
                            >
                              <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 bg-slate-200">
                                <img
                                  src={moment.avatar}
                                  alt={moment.username}
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[10px] font-black text-gray-800 truncate">
                                    {moment.username}
                                  </span>
                                  <span className="text-[8px] text-gray-400 shrink-0">
                                    {moment.time}
                                  </span>
                                </div>
                                <p className="text-[9px] text-brand-600 font-bold mt-0.5 truncate">
                                  📍 {moment.poiName} · {moment.mood}
                                </p>
                                <p className="text-[9px] text-gray-500 mt-1 leading-relaxed line-clamp-2">
                                  {moment.content}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}

                {currentScreen === "route-recap" && generatedRoute && (
                  <motion.div
                    key="screen-route-recap"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 30 }}
                    className="absolute inset-0"
                  >
                    <RouteRecap
                      route={generatedRoute}
                      records={routeRecords}
                      onBack={() => setCurrentScreen("explore")}
                      onPublishRecap={handlePublishRouteRecap}
                      onExploreMore={handleExploreMoreRoutes}
                    />
                  </motion.div>
                )}

                {currentScreen === "routes-list" && (
                  <motion.div
                    key="screen-routes-list"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    className="absolute inset-0 z-40"
                  >
                    <RoutesList
                      city={pendingCity}
                      style={pendingStyle}
                      capsuleLabel={capsuleLabel}
                      onBackToMood={() => {
                        setCurrentScreen("mood");
                        setActiveTab("home");
                      }}
                      onSelectRoute={(st, rt, cy, name, dist, bud) => {
                        setExploreSource("routes-list");
                        handleGenerateRoute(st, rt, cy, name, dist, bud);
                      }}
                      isLoading={isLoading}
                    />
                  </motion.div>
                )}

              </AnimatePresence>
            </div>

            {/* Bottom Safe Indicator bar */}
            <div className="h-6 bg-white w-full shrink-0 flex items-center justify-center">
              <div className="w-32 h-1 bg-neutral-300 rounded-full" />
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
