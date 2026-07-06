import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronLeft, 
  MapPin, 
  Heart, 
  Compass, 
  Navigation, 
  Sparkles,
  Award,
  Users
} from "lucide-react";

interface RoutesTabProps {
  onBackToHome: () => void;
  onSelectRoute: (
    style: string,
    rate: string,
    city: string,
    routeName: string,
    distance?: "near" | "medium" | "far",
    budget?: "low" | "medium" | "high"
  ) => void;
}

interface RouteCardItem {
  id: string;
  title: string;
  desc: string;
  image: string;
  darkBadges: string[];
  pastelBadges: string[];
  smallTags: string[];
  location: string;
  likesCount: number;
  categories: string[];
  style: string;
  city: string;
}

const initialRoutes: RouteCardItem[] = [
  {
    id: "route-card-1",
    title: "武康路梧桐慢走线",
    desc: "从武康大楼走到安福路和复兴西路，梧桐树影、街角店铺和慢节奏都很适合一个人边走边拍。",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=400",
    darkBadges: ["梧桐树影", "治愈慢走"],
    pastelBadges: ["治愈慢走", "一个人出门"],
    smallTags: ["武康大楼", "安福路街景", "咖啡停留"],
    location: "上海 · 徐汇 / 衡复",
    likesCount: 2800,
    categories: ["治愈慢走", "一个人出门"],
    style: "法式复古",
    city: "上海"
  },
  {
    id: "route-card-2",
    title: "北外滩夜景表达线",
    desc: "适合在北外滩沿线拍浦江夜景和城市线条，步行强度不高，但视觉回报很稳定。",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=400",
    darkBadges: ["河岸夜景", "热闹表达"],
    pastelBadges: ["热闹表达", "情侣约会"],
    smallTags: ["浦江天际线", "滨江步道", "夜景封面"],
    location: "上海 · 北外滩",
    likesCount: 4100,
    categories: ["情侣约会", "下班放空"],
    style: "多米诺多巴胺",
    city: "上海"
  },
  {
    id: "route-card-3",
    title: "鼓楼慢调红墙漫步线",
    desc: "避开主街喧闹，从烟袋斜街后巷走到钟鼓楼，倾听古老鸽哨声，感受胡同独有的红墙慢调。",
    image: "https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?auto=format&fit=crop&q=80&w=400",
    darkBadges: ["钟鼓楼红墙", "老街胡同"],
    pastelBadges: ["下班放空", "一个人出门"],
    smallTags: ["鼓楼露台", "红墙拍照", "钟楼广场"],
    location: "北京 · 东城",
    likesCount: 5300,
    categories: ["一个人出门", "下班放空"],
    style: "日系轻复古",
    city: "北京"
  },
  {
    id: "route-card-4",
    title: "思南公馆梧桐深处浪漫",
    desc: "幽静的思南路上，英式、法式、西班牙式老洋房鳞次栉比。最适合情侣在漫天落叶下低语漫步。",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400",
    darkBadges: ["洋房红砖", "梧桐落叶"],
    pastelBadges: ["情侣约会", "治愈慢走"],
    smallTags: ["复古画展", "街角花店", "思南公馆"],
    location: "上海 · 黄浦",
    likesCount: 4900,
    categories: ["情侣约会", "治愈慢走"],
    style: "法式复古",
    city: "上海"
  },
  {
    id: "route-card-5",
    title: "东山口复古洋房游荡",
    desc: "清水红砖墙、复古铁艺大门与阳光穿透的庭院，带上一部胶片相机，随时记录怀旧人文感。",
    image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=400",
    darkBadges: ["复古红砖", "胶片怀旧"],
    pastelBadges: ["治愈慢走", "下班放空"],
    smallTags: ["复古洋房", "咖啡歇脚", "潮牌店打卡"],
    location: "广州 · 东山口",
    likesCount: 3200,
    categories: ["治愈慢走", "下班放空"],
    style: "美式机能",
    city: "上海"
  },
  {
    id: "route-card-6",
    title: "西湖苏堤幽静晨光线",
    desc: "清晨的苏堤几乎没有游客，只有淡淡的湖雾和远处的雷峰塔，非常适合晨光下的情绪大片拍摄。",
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=400",
    darkBadges: ["湖光晨雾", "苏堤柳影"],
    pastelBadges: ["治愈慢走", "一个人出门"],
    smallTags: ["三潭印月", "雷峰夕照", "断桥残雪"],
    location: "杭州 · 西湖",
    likesCount: 6700,
    categories: ["治愈慢走", "一个人出门"],
    style: "日系轻复古",
    city: "杭州"
  }
];

const categoryTabs = [
  { label: "全部", value: "全部" },
  { label: "治愈慢走", value: "治愈慢走" },
  { label: "下班放空", value: "下班放空" },
  { label: "情侣约会", value: "情侣约会" },
  { label: "一个人出门", value: "一个人出门" }
];

export default function RoutesTab({
  onBackToHome,
  onSelectRoute
}: RoutesTabProps) {
  const [activeCategory, setActiveCategory] = useState("全部");
  const [routes, setRoutes] = useState<RouteCardItem[]>(initialRoutes);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});

  const handleLikeToggle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering route select click
    setLikedMap(prev => {
      const currentlyLiked = !!prev[id];
      const nextState = !currentlyLiked;
      
      setRoutes(currRoutes => 
        currRoutes.map(item => {
          if (item.id === id) {
            return {
              ...item,
              likesCount: nextState ? item.likesCount + 1 : item.likesCount - 1
            };
          }
          return item;
        })
      );
      return {
        ...prev,
        [id]: nextState
      };
    });
  };

  const filteredRoutes = activeCategory === "全部" 
    ? routes 
    : routes.filter(r => r.categories.includes(activeCategory));

  // Split into left and right columns for beautiful RED-style masonry layout
  const leftColumnRoutes = filteredRoutes.filter((_, idx) => idx % 2 === 0);
  const rightColumnRoutes = filteredRoutes.filter((_, idx) => idx % 2 === 1);

  const formatLikes = (count: number) => {
    if (count >= 1000) {
      return (count / 1000).toFixed(1) + "k";
    }
    return count.toString();
  };

  return (
    <div className="flex flex-col h-full bg-[#f6f5f8] overflow-y-auto relative font-sans">
      
      {/* HEADER SECTION (小红书/抖音风) */}
      <div 
        id="routes-tab-header"
        className="sticky top-0 bg-white/95 backdrop-blur-md px-4 py-3 shrink-0 flex items-center justify-center z-20 border-b border-gray-100/80 shadow-3xs"
      >
        <h2 
          id="routes-tab-title"
          className="text-[15px] font-black text-gray-900 tracking-wide font-sans text-center"
        >
          路线
        </h2>
      </div>

      {/* HORIZONTAL CATEGORY SCROLL BAR */}
      <div 
        id="routes-category-scroll"
        className="sticky top-11 bg-white/95 backdrop-blur-md py-3 px-4 shrink-0 flex items-center z-10 border-b border-gray-50/80 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden overflow-x-auto gap-2.5"
      >
        {categoryTabs.map((cat) => {
          const isSelected = activeCategory === cat.value;
          return (
            <button
              key={cat.value}
              id={`category-tag-${cat.value}`}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-1.5 rounded-full text-[11px] font-bold transition-all duration-300 shrink-0 cursor-pointer border ${
                isSelected 
                  ? "bg-brand-500 border-brand-500 text-white font-black shadow-xs" 
                  : "bg-gray-100/70 hover:bg-gray-200/80 border-transparent text-gray-500"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* TWO-COLUMN GRID WATERFALL (小红书排版) */}
      <div 
        id="routes-tab-grid"
        className="p-3.5 flex-1 pb-24 grid grid-cols-2 gap-3.5 items-start"
      >
        {filteredRoutes.length === 0 ? (
          <div className="col-span-2 py-16 text-center space-y-3 bg-white rounded-3xl p-6 border border-gray-100/80">
            <Compass className="w-8 h-8 text-brand-300 mx-auto animate-bounce" />
            <p className="text-xs font-black text-gray-700">未找到相关路线</p>
            <p className="text-[10px] text-gray-400 max-w-[180px] mx-auto leading-relaxed">
              请切换到其他路线主题继续浏览，开启专属同频漫步生活！
            </p>
          </div>
        ) : (
          <>
            {/* LEFT COLUMN */}
            <div className="flex flex-col gap-3.5">
              {leftColumnRoutes.map((route) => (
                <motion.div
                  key={route.id}
                  layout
                  id={`route-card-${route.id}`}
                  onClick={() => onSelectRoute(route.style, "95%", route.city, route.title)}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100/70 shadow-3xs hover:shadow-2xs active:scale-[0.98] transition-all duration-300 flex flex-col cursor-pointer group"
                >
                  {/* Image Container */}
                  <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden relative">
                    <img 
                      src={route.image} 
                      alt={route.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark semi-transparent pills on top left/right corner */}
                    <div className="absolute top-2 left-2 flex flex-wrap gap-1 max-w-[90%]">
                      {route.darkBadges.slice(0, 2).map((badge, idx) => (
                        <span 
                          key={idx}
                          className="text-[8px] font-black bg-black/45 backdrop-blur-md text-white px-1.5 py-0.5 rounded"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-3 text-left space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      
                      {/* Pastel tags (light background, dark text) below image */}
                      <div className="flex flex-wrap gap-1">
                        {route.pastelBadges.map((badge, idx) => (
                          <span 
                            key={idx}
                            className="bg-brand-50 border border-brand-100/50 text-brand-700 text-[8px] font-extrabold px-1.5 py-0.2 rounded"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>

                      {/* Title */}
                      <h3 className="text-xs font-black text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-1 leading-tight">
                        {route.title}
                      </h3>

                      {/* Description */}
                      <p className="text-[10px] text-gray-400 font-medium leading-normal line-clamp-2">
                        {route.desc}
                      </p>

                      {/* Small Outline tags */}
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {route.smallTags.map((tag, idx) => (
                          <span 
                            key={idx}
                            className="border border-dashed border-gray-200 text-gray-400 text-[8px] font-bold px-1 rounded-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                    </div>

                    {/* Footer Row */}
                    <div className="flex items-center justify-between pt-2 border-t border-gray-50 shrink-0">
                      <span className="text-[8px] font-bold text-gray-400 flex items-center min-w-0 max-w-[65%] truncate">
                        <MapPin className="w-2.5 h-2.5 text-brand-500 mr-0.5 shrink-0" />
                        <span className="truncate">{route.location}</span>
                      </span>
                      
                      {/* Heart Like Action */}
                      <button
                        onClick={(e) => handleLikeToggle(route.id, e)}
                        className="flex items-center space-x-0.5 hover:opacity-85 active:scale-90 transition-transform cursor-pointer text-rose-500"
                      >
                        <Heart 
                          className={`w-3.5 h-3.5 ${
                            likedMap[route.id] 
                              ? "fill-rose-500 text-rose-500 animate-pulse" 
                              : "text-gray-300"
                          }`} 
                        />
                        <span className="text-[9px] font-black text-gray-400 min-w-[20px]">
                          {formatLikes(route.likesCount)}
                        </span>
                      </button>
                    </div>

                  </div>
                </motion.div>
              ))}
            </div>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col gap-3.5">
              {rightColumnRoutes.map((route) => (
                <motion.div
                  key={route.id}
                  layout
                  id={`route-card-${route.id}`}
                  onClick={() => onSelectRoute(route.style, "95%", route.city, route.title)}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100/70 shadow-3xs hover:shadow-2xs active:scale-[0.98] transition-all duration-300 flex flex-col cursor-pointer group"
                >
                  {/* Image Container */}
                  <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden relative">
                    <img 
                      src={route.image} 
                      alt={route.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark semi-transparent pills on top left/right corner */}
                    <div className="absolute top-2 left-2 flex flex-wrap gap-1 max-w-[90%]">
                      {route.darkBadges.slice(0, 2).map((badge, idx) => (
                        <span 
                          key={idx}
                          className="text-[8px] font-black bg-black/45 backdrop-blur-md text-white px-1.5 py-0.5 rounded"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-3 text-left space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      
                      {/* Pastel tags (light background, dark text) below image */}
                      <div className="flex flex-wrap gap-1">
                        {route.pastelBadges.map((badge, idx) => (
                          <span 
                            key={idx}
                            className="bg-brand-50 border border-brand-100/50 text-brand-700 text-[8px] font-extrabold px-1.5 py-0.2 rounded"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>

                      {/* Title */}
                      <h3 className="text-xs font-black text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-1 leading-tight">
                        {route.title}
                      </h3>

                      {/* Description */}
                      <p className="text-[10px] text-gray-400 font-medium leading-normal line-clamp-2">
                        {route.desc}
                      </p>

                      {/* Small Outline tags */}
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {route.smallTags.map((tag, idx) => (
                          <span 
                            key={idx}
                            className="border border-dashed border-gray-200 text-gray-400 text-[8px] font-bold px-1 rounded-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                    </div>

                    {/* Footer Row */}
                    <div className="flex items-center justify-between pt-2 border-t border-gray-50 shrink-0">
                      <span className="text-[8px] font-bold text-gray-400 flex items-center min-w-0 max-w-[65%] truncate">
                        <MapPin className="w-2.5 h-2.5 text-brand-500 mr-0.5 shrink-0" />
                        <span className="truncate">{route.location}</span>
                      </span>
                      
                      {/* Heart Like Action */}
                      <button
                        onClick={(e) => handleLikeToggle(route.id, e)}
                        className="flex items-center space-x-0.5 hover:opacity-85 active:scale-90 transition-transform cursor-pointer text-rose-500"
                      >
                        <Heart 
                          className={`w-3.5 h-3.5 ${
                            likedMap[route.id] 
                              ? "fill-rose-500 text-rose-500 animate-pulse" 
                              : "text-gray-300"
                          }`} 
                        />
                        <span className="text-[9px] font-black text-gray-400 min-w-[20px]">
                          {formatLikes(route.likesCount)}
                        </span>
                      </button>
                    </div>

                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>

    </div>
  );
}
