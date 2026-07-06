import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Compass, 
  Sparkles, 
  MapPin, 
  ArrowRight, 
  Loader, 
  Camera, 
  Sliders, 
  Heart, 
  Moon, 
  Users, 
  ChevronDown, 
  Sparkle
} from "lucide-react";

interface MoodSelectorProps {
  onGenerate: (style: string, rate: string, city: string, isDirect?: boolean, capsuleLabel?: string) => void;
  isLoading: boolean;
}

// Preset matching styles and presets of the screenshot
const presets = [
  { 
    id: "一个人出片路线", 
    style: "极简冷淡", 
    label: "一个人出片路线", 
    icon: Heart, 
    iconColor: "text-brand-600", 
    bgColor: "bg-brand-50/70",
    borderColor: "border-brand-100"
  },
  { 
    id: "情侣约会拍照", 
    style: "日系轻复古", 
    label: "情侣约会拍照", 
    icon: Sparkle, 
    iconColor: "text-emerald-500", 
    bgColor: "bg-emerald-50/70",
    borderColor: "border-emerald-100"
  },
  { 
    id: "下班1小时拍夜景", 
    style: "街头潮酷", 
    label: "下班1小时拍夜景", 
    icon: Moon, 
    iconColor: "text-teal-600", 
    bgColor: "bg-teal-50/70",
    borderColor: "border-teal-100"
  },
  { 
    id: "亲子半日记录", 
    style: "多米诺多巴胺", 
    label: "亲子半日记录", 
    icon: Users, 
    iconColor: "text-green-600", 
    bgColor: "bg-green-50/70",
    borderColor: "border-green-100"
  }
];

const rates = [
  { id: "70%", label: "70% 随手街拍", desc: "手机轻装日常" },
  { id: "85%", label: "85% 氛围神图", desc: "黄金斜光构图" },
  { id: "95%+", label: "95%+ 极致大片", desc: "专业单反大光圈" }
];

const domesticCities = ["上海", "北京", "深圳", "广州", "杭州", "成都", "大理", "西安", "阿勒泰"];
const overseasCities = ["东京", "巴黎", "伦敦", "纽约", "京都", "清迈", "冰岛", "新加坡"];

export default function MoodSelector({ onGenerate, isLoading }: MoodSelectorProps) {
  const [selectedStyle, setSelectedStyle] = useState("法式复古");
  const [selectedRate, setSelectedRate] = useState("85%");
  const [selectedCity, setSelectedCity] = useState("上海");
  const [showCitySelector, setShowCitySelector] = useState(false);
  
  // Custom query state (the text input at the bottom)
  const [customText, setCustomText] = useState("");
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  React.useEffect(() => {
    if (isLoading) {
      const steps = [
        "正在搜集今日适合您风格的街角...",
        "正在为您匹配契合色调的绝佳背景...",
        "正在智能测算黄金拍摄角度与机位...",
        "主页定制美学漫游图纸生成中..."
      ];
      setLoadingStep(0);
      const interval = setInterval(() => {
        setLoadingStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
      }, 600);
      return () => clearInterval(interval);
    }
  }, [isLoading]);

  const loadingMessages = [
    "正在搜集今日适合您风格的街角...",
    "正在为您匹配契合色调的绝佳背景...",
    "正在智能测算黄金拍摄角度与机位...",
    "主页定制美学漫游图纸生成中..."
  ];

  const handleStartGeneration = (styleOverride?: string, isDirect?: boolean) => {
    const finalStyle = styleOverride || customText.trim() || selectedStyle;
    onGenerate(finalStyle, selectedRate, selectedCity, isDirect);
  };

  const handleCustomQuerySubmit = () => {
    if (isLoading) return;

    const query = customText.trim();
    const label = query || `${selectedCity} ${selectedStyle}出片路线`;
    
    // Keep the same transition as preset capsules: loading animation first, then route list.
    // The typed query is passed as the list title/query label so existing routes can be reused and remixed.
    onGenerate(selectedStyle, selectedRate, selectedCity, false, label);
  };

  // Get featured card based on city & style
  const getFeaturedCard = () => {
    if (selectedCity === "上海") {
      return {
        title: "静安寺下班出片线",
        sub: "围绕静安寺和南京西路一带走一圈，灯光霓虹如梦境...",
        tags: ["释放压力", "2h", "2.1k"],
        path: "静安寺 → 南京西路橱窗 → 街角轻食 → 夜色路口",
        subtags: ["寺庙金顶", "商圈橱窗"],
        bottomInfo: "最佳机位 3 · 出片美学建议 2",
        img: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=600",
        distance: "0.9km",
        style: "街头潮酷"
      };
    } else if (selectedCity === "北京") {
      return {
        title: "前门暖调日系夕阳线",
        sub: "漫步前门与老胡同瓦片，在逆光中记录温情的故事...",
        tags: ["慢调治愈", "1.5h", "1.8k"],
        path: "前门街区 → 朱家胡同 → 屋顶咖啡 → 槐树老门",
        subtags: ["四合院瓦片", "原木老红门"],
        bottomInfo: "最佳机位 3 · 出片美学建议 2",
        img: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&q=80&w=600",
        distance: "1.2km",
        style: "日系轻复古"
      };
    } else {
      return {
        title: `${selectedCity}美学探秘路线`,
        sub: `搜集了适合「${selectedStyle}」风格的宝藏机位，高出片率保驾护航...`,
        tags: ["限时特推", "1.2h", "920"],
        path: "美学地标 → 独立咖啡屋 → 艺术几何楼梯 → 创意橱窗",
        subtags: ["冷暖对比", "特色机位"],
        bottomInfo: "最佳机位 3 · 出片美学建议 2",
        img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600",
        distance: "1.5km",
        style: selectedStyle
      };
    }
  };

  const featured = getFeaturedCard();

  return (
    <div className="flex flex-col h-full bg-[#f8f7fa] relative overflow-hidden font-sans">
      {/* Header Bar */}
      <div className="p-4 pt-5 pb-3 flex items-center justify-between z-30">
        <h1 className="text-xl font-extrabold tracking-tight text-gray-900 font-display">
          PhotoWalk
        </h1>
        
        {/* City & Near Location Selector Pill */}
        <div className="relative">
          <button
            id="btn-trigger-city-selector"
            onClick={() => setShowCitySelector(!showCitySelector)}
            className="flex items-center space-x-1 px-3 py-1.5 bg-white text-gray-700 rounded-full text-[11px] font-bold shadow-3xs hover:bg-gray-50 border border-gray-100/50 cursor-pointer"
          >
            <span>{selectedCity}</span>
            <ChevronDown className="w-3 h-3 text-gray-400" />
            <span className="text-gray-300 mx-1">|</span>
            <span className="text-gray-400 text-[10px] font-medium">静安寺附近</span>
          </button>

          {showCitySelector && (
            <>
              <div 
                className="fixed inset-0 z-40 bg-transparent" 
                onClick={() => setShowCitySelector(false)} 
              />
              <div className="absolute right-0 mt-1.5 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 p-3.5 z-50 space-y-3 animate-fade-in max-h-[350px] overflow-y-auto">
                <div>
                  <h4 className="text-[9px] font-extrabold text-gray-400 tracking-wider uppercase mb-2">
                    🇨🇳 国内城市
                  </h4>
                  <div className="grid grid-cols-3 gap-1">
                    {domesticCities.map((city) => (
                      <button
                        key={city}
                        id={`btn-city-select-${city}`}
                        onClick={() => {
                          setSelectedCity(city);
                          setShowCitySelector(false);
                        }}
                        className={`py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                          selectedCity === city
                            ? "bg-brand-500 text-white"
                            : "bg-gray-50 hover:bg-gray-100 text-gray-600"
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-2.5">
                  <h4 className="text-[9px] font-extrabold text-gray-400 tracking-wider uppercase mb-2">
                    ✈️ 海外灵感
                  </h4>
                  <div className="grid grid-cols-3 gap-1">
                    {overseasCities.map((city) => (
                      <button
                        key={city}
                        id={`btn-city-select-${city}`}
                        onClick={() => {
                          setSelectedCity(city);
                          setShowCitySelector(false);
                        }}
                        className={`py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                          selectedCity === city
                            ? "bg-brand-500 text-white"
                            : "bg-gray-50 hover:bg-gray-100 text-gray-600"
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto px-4 pb-32 space-y-5">
        
        {/* Title Section (这次想去哪拍？) */}
        <div className="space-y-1">
          <span className="text-[9px] uppercase tracking-wider text-brand-600 font-extrabold block">
            YOUR NEXT PHOTO WALK
          </span>
          <h2 className="text-2xl font-extrabold text-[#110e24] tracking-tight leading-tight">
            这次想去哪拍？
          </h2>
          <p className="text-xs text-gray-400 leading-relaxed max-w-xs">
            说出情绪、地点或想拍的画面，我来帮你排路线，边走边拍，自动成稿。
          </p>
        </div>

        {/* 2x2 Preset Pills Grid (1:1 with screenshot layout) */}
        <div className="grid grid-cols-2 gap-2.5">
          {presets.map((p) => {
            const Icon = p.icon;
            const isSelected = selectedStyle === p.style;
            return (
              <button
                key={p.id}
                id={`btn-preset-${p.id}`}
                onClick={() => {
                  setSelectedStyle(p.style);
                  // Trigger immediately for smooth quick-walk with loading animation and routes recommendation list transition
                  onGenerate(p.style, selectedRate, selectedCity, false, p.label);
                }}
                className={`flex items-center space-x-2.5 p-2 px-3 bg-white hover:bg-slate-50 border transition-all rounded-full cursor-pointer text-left ${
                  isSelected ? "border-brand-500 ring-1 ring-brand-100" : "border-transparent shadow-3xs"
                }`}
              >
                <div className={`w-6 h-6 rounded-full ${p.bgColor} flex items-center justify-center shrink-0`}>
                  <Icon className={`w-3.5 h-3.5 ${p.iconColor}`} />
                </div>
                <span className="text-xs font-bold text-gray-800 truncate">
                  {p.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Beautiful Recommended Card (1:1 styling with screenshot card) */}
        <div className="space-y-2">
          <div 
            id="card-featured-route"
            onClick={() => handleStartGeneration(featured.style, true)}
            className="bg-white rounded-[24px] overflow-hidden border border-gray-100 shadow-sm flex flex-col cursor-pointer hover:shadow-md hover:border-gray-200 transition-all duration-300"
          >
            {/* Image Header Area */}
            <div className="h-32 relative overflow-hidden bg-slate-100">
              <img
                src={featured.img}
                alt={featured.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              
              {/* Badges Top Left inside image */}
              <div className="absolute top-2 left-2 flex flex-col gap-1 items-start max-w-[70%]">
                <div className="bg-black/50 backdrop-blur-xs text-white/95 text-[8px] font-bold px-2 py-0.5 rounded flex items-center space-x-1">
                  <MapPin className="w-2.5 h-2.5 text-rose-400" />
                  <span>附近出片路线</span>
                </div>
              </div>

              {/* Badge Top Right */}
              <div className="absolute top-2.5 right-2.5 bg-black/40 backdrop-blur-md text-white text-[9px] font-extrabold px-2 py-1 rounded-full">
                {featured.distance}
              </div>

              {/* Inside Image Title & Subtitle */}
              <div className="absolute bottom-2.5 inset-x-3.5 text-white">
                <h3 className="text-sm font-extrabold leading-tight tracking-tight">
                  {featured.title}
                </h3>
                <p className="text-[9px] text-white/80 truncate mt-0.5">
                  {featured.sub}
                </p>
              </div>
            </div>

            {/* White Info Area */}
            <div className="p-3.5 space-y-2 text-xs">
              {/* Vibe Tags & Purple Walk button */}
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-1.5 text-[10px] font-bold text-brand-600">
                  <span>{featured.tags[0]}</span>
                  <span className="text-gray-300">•</span>
                  <span>{featured.tags[1]}</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-400 font-normal">收藏 {featured.tags[2]}</span>
                </div>
                
                {/* Purple Walk Button */}
                <button
                  id="btn-walk-featured"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStartGeneration(featured.style, true);
                  }}
                  className="bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold px-3 py-1 rounded-full text-[11px] flex items-center space-x-0.5 transition-all cursor-pointer"
                >
                  <span>Walk</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              {/* Route Path Sequence */}
              <div className="text-[11px] font-bold text-gray-700 truncate pt-0.5">
                {featured.path}
              </div>

              {/* Subtags pills */}
              <div className="flex items-center gap-1.5 pt-0.5">
                {featured.subtags.map((st, sidx) => (
                  <span
                    key={`st-${sidx}`}
                    className="text-[9px] font-bold text-gray-500 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-md"
                  >
                    {st}
                  </span>
                ))}
              </div>

              {/* Bottom Specs Info */}
              <div className="text-[10px] text-gray-400 border-t border-gray-50 pt-2 flex items-center justify-between">
                <span className="whitespace-nowrap truncate">{featured.bottomInfo}</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Floating Bottom Custom Input & Editor bar (最下方可以自己编辑 + Sliders filter) */}
      <div className="absolute bottom-2 inset-x-4 bg-white/95 backdrop-blur-md p-2 rounded-2xl shadow-xl border border-gray-100/80 z-40 flex items-center justify-between gap-2">
        {/* Sliders Filter Settings button */}
        <button
          id="btn-toggle-sliders-gear"
          onClick={() => setShowFilterModal(!showFilterModal)}
          className={`p-2.5 rounded-xl transition-all cursor-pointer shrink-0 ${
            showFilterModal ? "bg-brand-50 text-brand-600" : "bg-slate-50 text-gray-500 hover:text-gray-800 hover:bg-slate-100"
          }`}
        >
          <Sliders className="w-4 h-4" />
        </button>

        {/* Input Textbox */}
        <input
          type="search"
          placeholder="输入情绪、地点或想拍的画面..."
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing) {
              e.preventDefault();
              handleCustomQuerySubmit();
            }
          }}
          enterKeyHint="search"
          inputMode="text"
          autoComplete="off"
          aria-label="输入情绪、地点或想拍的画面"
          disabled={isLoading}
          className="flex-1 min-w-0 text-base sm:text-xs py-2 bg-transparent border-none outline-none text-gray-800 placeholder-gray-400 font-medium disabled:opacity-60"
        />

        {/* Purple Submit Button */}
        <button
          id="btn-submit-custom-route"
          onClick={handleCustomQuerySubmit}
          disabled={isLoading}
          aria-label="生成路线列表"
          className="w-8 h-8 rounded-full bg-brand-500 hover:bg-brand-600 text-white flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-sm disabled:opacity-50"
        >
          {isLoading ? (
            <Loader className="w-4 h-4 animate-spin" />
          ) : (
            <ArrowRight className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Sliders overlay - choose equipment and rate smoothly */}
      <AnimatePresence>
        {showFilterModal && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black/25 backdrop-blur-3xs z-40" 
              onClick={() => setShowFilterModal(false)}
            />
            {/* Filter Tray Panel */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="absolute bottom-20 inset-x-4 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 z-40 space-y-3.5"
            >
              <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                <h4 className="text-xs font-extrabold text-gray-800 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-brand-600" />
                  <span>拍摄设备与出片标准配置</span>
                </h4>
                <button
                  onClick={() => setShowFilterModal(false)}
                  className="text-[10px] text-brand-600 font-extrabold hover:underline"
                >
                  确认
                </button>
              </div>

              <div className="space-y-2.5">
                <span className="text-[9px] font-extrabold text-gray-400 tracking-wider uppercase block">
                  📷 目标出片率与器材档次
                </span>
                
                <div className="grid grid-cols-3 gap-2">
                  {rates.map((r) => {
                    const isSelected = selectedRate === r.id;
                    return (
                      <button
                        key={r.id}
                        onClick={() => setSelectedRate(r.id)}
                        className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-0.5 ${
                          isSelected
                            ? "bg-brand-50 border-brand-500 text-brand-950"
                            : "bg-slate-50/50 border-transparent text-gray-600 hover:bg-slate-50"
                        }`}
                      >
                        <span className="text-[11px] font-extrabold">{r.label}</span>
                        <span className="text-[8px] text-gray-400 truncate">{r.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="text-[9px] text-gray-400 leading-normal italic bg-slate-50 p-2 rounded-lg">
                💡 配比完成后，在底部的对话框输入你的奇思妙想，点击右侧的紫色箭头，即可为您智能搭配路线！
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Loading Full Screen Animation */}
      {isLoading && (
        <div className="absolute inset-0 bg-white/95 backdrop-blur-xs z-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
          <div className="relative mb-5">
            <div className="w-12 h-12 rounded-2xl bg-brand-50 flex items-center justify-center text-brand-500 pulse-circle">
              <Compass className="w-6 h-6 animate-spin" />
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-rose-400 animate-ping" />
          </div>
          <div className="space-y-2 max-w-xs">
            <h4 className="font-display font-extrabold text-gray-800 text-sm">正在规划路线</h4>
            <p className="text-[10px] text-brand-700 font-bold h-6 flex items-center justify-center">
              专属路线生成中。
            </p>
            <div className="w-24 h-1 bg-gray-100 rounded-full mx-auto overflow-hidden">
              <motion.div
                className="h-full bg-brand-600"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.4, ease: "linear" }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
