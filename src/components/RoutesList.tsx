import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  MapPin, 
  Sparkles, 
  Sliders, 
  ArrowRight, 
  Heart, 
  Camera, 
  Compass, 
  Coins, 
  Map, 
  MessageSquare,
  HelpCircle,
  Share2
} from "lucide-react";

interface RoutesListProps {
  city: string;
  style: string;
  capsuleLabel?: string;
  onBackToMood: () => void;
  onSelectRoute: (
    style: string,
    rate: string,
    city: string,
    routeName: string,
    distance: "near" | "medium" | "far",
    budget: "low" | "medium" | "high"
  ) => void;
  isLoading: boolean;
}

interface RouteItem {
  id: string;
  name: string;
  desc: string;
  spots: string;
  distance: string;
  time: string;
  spend: string;
  rating: string;
  scorePercent: number;
  highlight: string;
  photoTip: string;
  imageUrl: string;
  vibeTags: string[];
}

export default function RoutesList({
  city,
  style,
  capsuleLabel,
  onBackToMood,
  onSelectRoute,
  isLoading: globalLoading
}: RoutesListProps) {
  const [inputText, setInputText] = useState("");
  const [activeQuery, setActiveQuery] = useState(capsuleLabel || "");
  const [distance, setDistance] = useState<"near" | "medium" | "far">("medium");
  const [budget, setBudget] = useState<"low" | "medium" | "high">("medium");
  const [showFilters, setShowFilters] = useState(false);
  const [localLoading, setLocalLoading] = useState(false);
  const [showShareToast, setShowShareToast] = useState(false);
  const displayTitle = capsuleLabel || style;

  const handleShareClick = () => {
    setShowShareToast(true);
    setTimeout(() => {
      setShowShareToast(false);
    }, 2000);
  };

  // Trigger brief local loading animation when filters change
  useEffect(() => {
    setLocalLoading(true);
    const timer = setTimeout(() => {
      setLocalLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [distance, budget, activeQuery]);

  useEffect(() => {
    const query = capsuleLabel || "";
    setInputText("");
    setActiveQuery(query);
  }, [capsuleLabel]);

  // Handle preset suggestions
  const handlePresetQuery = (q: string) => {
    if (activeQuery === q) {
      setInputText("");
      setActiveQuery("");
    } else {
      setInputText(q);
      setActiveQuery(q);
    }
  };

  // Generate dynamic route options based on filters and query text
  const generateRoutes = (): RouteItem[] => {
    const isQuiet = activeQuery.includes("安静") || activeQuery.includes("静") || inputText.includes("安静");
    const isCafe = activeQuery.includes("咖啡") || activeQuery.includes("下午茶");
    const isNight = activeQuery.includes("夜景") || activeQuery.includes("夜");
    const isDopamine = activeQuery.includes("元气") || activeQuery.includes("多巴胺");

    const distanceMeta = {
      near: { label: "近距离", dist: "1.2km", time: "35分钟" },
      medium: { label: "中距离", dist: "2.4km", time: "1.1小时" },
      far: { label: "远距离", dist: "4.1km", time: "2.3小时" }
    }[distance];

    const budgetMeta = {
      low: { spend: "¥0 - ¥20" },
      medium: { spend: "¥40 - ¥80" },
      high: { spend: "¥120 - ¥200" }
    }[budget];

    if (city === "上海") {
      return [
        {
          id: "sh-route-1",
          name: isQuiet 
            ? `安福路「经典法式复古 · 隐秘里弄静谧线」` 
            : isCafe 
              ? `安福路「法式复古 · 精品手冲咖啡漫步线」`
              : `安福路「经典法式复古电影感画报线」`,
          desc: isQuiet
            ? "清幽静谧的海派石库门拐角与欧式老建筑，避开喧嚣都市，寻找光影故事的落脚点。"
            : "墨绿大叶法国梧桐、海派红砖洋房与街角咖啡香交织，法式风衣与秋日暖阳的最佳舞台。",
          spots: isQuiet 
            ? "RAC 拐角隐秘弄堂 ➡️ 话剧中心红砖偏门 ➡️ 巨鹿别墅老铁门" 
            : "RAC Bar 吧台 ➡️ 话剧中心经典红砖墙 ➡️ Sunflour阳光落地窗",
          distance: distanceMeta.dist,
          time: distanceMeta.time,
          spend: budgetMeta.spend,
          rating: "⭐⭐⭐⭐⭐",
          scorePercent: 98,
          highlight: "RAC墨绿复古露天位、高大梧桐树影下的经典电影感站位",
          photoTip: isQuiet
            ? "选择清晨8-10点造访，在静谧弄堂的木质雕花门前低头慢行，微风吹动落叶，长焦大光圈对焦，电影感呼之欲出。"
            : "身着暖驼色风衣，在阳光透过梧桐树的斑驳碎影里大步向前走，利用拿起的法式咖啡杯作为虚化前景进行抓拍。",
          imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&h=400&q=80",
          vibeTags: isQuiet ? ["幽静僻雅", "人文温度"] : ["街头电影感", "复古海派"]
        },
        {
          id: "sh-route-2",
          name: isQuiet
            ? `乌鲁木齐中路「硬朗清水混凝土 · 慢调冷静冥想线」`
            : isNight
              ? `乌鲁木齐中路「现代工业 · 赛博冷蓝霓虹夜景线」`
              : `乌鲁木齐中路「极简现代硬朗清水工业线」`,
          desc: isQuiet
            ? "水泥灰、拉丝不锈钢折角与几何建筑立面，在几乎无人的极简冷色中让镜头聚焦最纯粹的肌理。"
            : "大面积水泥灰墙面、流线型不锈钢柜台与极简几何建筑空间，黑白色系穿搭的完美背景。",
          spots: isQuiet
            ? "多云书院无人角落 ➡️ M Stand清幽过道 ➡️ PLUSONE艺术馆侧门"
            : "多云书院旋转楼梯 ➡️ M Stand水泥工业旗舰店 ➡️ PLUSONE艺术馆前庭",
          distance: (parseFloat(distanceMeta.dist) * 0.9).toFixed(1) + "km",
          time: distanceMeta.time,
          spend: budgetMeta.spend,
          rating: "⭐⭐⭐⭐",
          scorePercent: 92,
          highlight: "高挑空清水不锈钢楼梯、几何折光镜面水泥墙",
          photoTip: isQuiet
            ? "寻找单一射灯照射的暗色不锈钢拐角，侧立闭眼迎光，半明半暗的阴影对比能最大程度凸显出面部轮廓与清冷故事感。"
            : "极力推荐黑色皮衣或剪裁硬朗的廓形西装，背靠冷灰色不锈钢立柱。采用下往上的仰拍视角，拉满冷峻疏离感。",
          imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&h=400&q=80",
          vibeTags: isQuiet ? ["极简断舍离", "冷静叙事"] : ["现代极简", "先锋工业风"]
        },
        {
          id: "sh-route-3",
          name: isQuiet
            ? `巨鹿路「微甜马卡龙 · 宁静多彩多巴胺路线」`
            : isDopamine || !isQuiet
              ? `巨鹿路「五彩撞色波普多巴胺元气线」`
              : `巨鹿路「马卡龙元气拼接艺术路线」`,
          desc: "马卡龙粉、明亮柠黄与趣味市集橱窗，用高饱和度的治愈色系拯救沉闷，让镜头充满蓬勃元气。",
          spots: "758创意拼接涂鸦墙 ➡️ 758趣味巨型公仔橱窗 ➡️ 弄堂手作复古集市",
          distance: (parseFloat(distanceMeta.dist) * 1.1).toFixed(1) + "km",
          time: (parseFloat(distanceMeta.time) * 1.1).toFixed(1) + (distanceMeta.time.includes("分钟") ? "分钟" : "小时"),
          spend: budgetMeta.spend,
          rating: "⭐⭐⭐⭐⭐",
          scorePercent: 95,
          highlight: "拼贴彩绘霓虹灯墙、高饱和明黄色巨型治愈橱窗",
          photoTip: "穿上对比色鲜明的明黄色或草绿色针织衫，手拿一只彩色风车或复古折纸，靠在粉彩色墙面上微倾头部大笑，画面超级治愈。",
          imageUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&h=400&q=80",
          vibeTags: ["多彩多巴胺", "治愈感满满"]
        }
      ];
    } else {
      // Beijing Default
      return [
        {
          id: "bj-route-1",
          name: isQuiet
            ? `前门朱家胡同「日系温情 · 避世夕阳老瓦片路线」`
            : `前门朱家胡同「日系温情瓦片夕阳漫步路线」`,
          desc: "老北京青砖古韵胡同遇上温暖逆光斜阳，燕麦色或纯白棉麻温情日常出片首选地。",
          spots: isQuiet
            ? "Berry Beans隐秘阁楼露台 ➡️ 未开放四合院老原木门 ➡️ 无人胡同槐树夹道"
            : "Berry Beans二楼露台 ➡️ 雕花原木四合院门 ➡️ 槐树逆光光影小道",
          distance: distanceMeta.dist,
          time: distanceMeta.time,
          spend: budgetMeta.spend,
          rating: "⭐⭐⭐⭐⭐",
          scorePercent: 99,
          highlight: "Berry Beans楼顶老灰色瓦片远景、夕阳斜照穿过古旧木门的明暗光影",
          photoTip: isQuiet
            ? "下午4点半至5点半。侧坐于偏僻里弄的老砖墙边，让逆光柔和勾勒出发丝的暖橙边缘，闭上双眼，静享北京老城的一隅安宁。"
            : "穿一袭燕麦色针织衫，坐在灰色瓦片屋顶上，逆光对焦发丝，让漫天金黄的夕阳融化在柔焦里，温柔到极致。",
          imageUrl: "https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?auto=format&fit=crop&w=600&h=400&q=80",
          vibeTags: isQuiet ? ["慢步调", "静谧时光"] : ["治愈系落日", "日系胶片"]
        },
        {
          id: "bj-route-2",
          name: isQuiet
            ? `三里屯「未来主义 · 冷光镜面僻静金属窄道」`
            : `三里屯「前卫机能潮酷暗黑不锈钢走廊线」`,
          desc: "太空银镜面拉丝钢墙与流线科技冷蓝霓虹，为前卫皮衣或黑灰色系穿搭提供梦幻感秀场。",
          spots: "太空舱银色金属弧墙 ➡️ CADAAVRE镜面概念店 ➡️ SODA Cafe流线不锈钢吧台",
          distance: (parseFloat(distanceMeta.dist) * 0.9).toFixed(1) + "km",
          time: distanceMeta.time,
          spend: budgetMeta.spend,
          rating: "⭐⭐⭐⭐",
          scorePercent: 94,
          highlight: "3D不锈钢镜面长廊折射、冷酷科幻霓虹灯柱",
          photoTip: "穿着亮黑色皮衣或亮色机能装束。站在不锈钢反射墙正中央，冷眼直视超广角镜头，利用多重折射叠影拍出赛博朋克的叛逆先锋感。",
          imageUrl: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=600&h=400&q=80",
          vibeTags: ["未来赛博", "高街先锋"]
        },
        {
          id: "bj-route-3",
          name: isQuiet
            ? `鼓楼东大街「慢调红墙 · 幽幽老巷怀旧复古线」`
            : `鼓楼东大街「慢调红墙复古胶片人文扫街线」`,
          desc: "红墙斑驳阴影、旧书铺旧唱片店与什刹海日落码头，极具故事颗粒感的人文扫街之旅。",
          spots: isQuiet
            ? "鼓楼露台幽僻位 ➡️ 烟袋斜街后巷旧书铺 ➡️ 什刹海清幽无船岸边"
            : "鼓楼咖啡露台 ➡️ 烟袋斜街旧书画铺 ➡️ 什刹海波光落日码头",
          distance: (parseFloat(distanceMeta.dist) * 1.1).toFixed(1) + "km",
          time: (parseFloat(distanceMeta.time) * 1.1).toFixed(1) + (distanceMeta.time.includes("分钟") ? "分钟" : "小时"),
          spend: budgetMeta.spend,
          rating: "⭐⭐⭐⭐⭐",
          scorePercent: 96,
          highlight: "鼓楼历史感斑驳大红墙、什刹海金色闪烁湖面",
          photoTip: "穿着复古大红或墨绿色的厚呢外套，站在朱红墙下的偏僻一隅。利用老书铺散落的光，微侧身体做回眸状，胶片色彩瞬间拉满。",
          imageUrl: "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=600&h=400&q=80",
          vibeTags: isQuiet ? ["老街古韵", "静心寻味"] : ["胶片人文", "旧时光"]
        }
      ];
    }
  };

  const reuseAndShuffleRoutes = (routes: RouteItem[]) => {
    if (!activeQuery || routes.length < 2) return routes;

    const seed = Array.from(activeQuery).reduce((sum, char) => sum + char.charCodeAt(0), 0);
    const offset = seed % routes.length;
    return [...routes.slice(offset), ...routes.slice(0, offset)];
  };

  const currentRoutes = reuseAndShuffleRoutes(generateRoutes());

  return (
    <div className="absolute inset-0 flex flex-col bg-slate-50/50 z-40">
      {/* Dynamic header navigation */}
      <div className="bg-white border-b border-gray-100/80 px-4 py-3 shrink-0 flex items-center justify-between shadow-3xs">
        <button
          id="btn-back-to-mood"
          onClick={onBackToMood}
          className="p-1.5 hover:bg-slate-50 rounded-lg transition-all text-gray-500 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        
        <div className="text-center">
          <h2 className="text-sm font-black text-gray-800">
            {displayTitle}
          </h2>
          <p className="text-[9px] font-bold text-gray-400 mt-0.5">
            已生成 {currentRoutes.length} 条可复用出片路线
          </p>
        </div>

        {/* Share Button */}
        <button
          id="btn-share-route-list"
          onClick={handleShareClick}
          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-50 text-brand-600 transition-all cursor-pointer active:scale-95"
          title="分享路线"
        >
          <Share2 className="w-4 h-4 text-brand-500" />
        </button>
      </div>

      {/* Main route items list container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-28 relative">
        
        {/* Local Loading Transition or Content */}
        {localLoading ? (
          <div className="py-20 flex flex-col items-center justify-center space-y-3">
            <div className="w-8 h-8 rounded-xl bg-brand-50 flex items-center justify-center text-brand-500 animate-spin">
              <Compass className="w-4 h-4" />
            </div>
            <p className="text-[10px] text-gray-400 font-bold animate-pulse">正在重新规划精细路线...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {currentRoutes.map((route, idx) => (
              <div
                key={route.id}
                onClick={() => onSelectRoute(
                  activeQuery ? `${style} · ${activeQuery}` : style,
                  "95%",
                  city,
                  route.name,
                  distance,
                  budget
                )}
                className="group bg-white rounded-2xl border border-gray-100/90 shadow-2xs hover:shadow-sm overflow-hidden transition-all duration-300 flex flex-col cursor-pointer relative"
              >
                {/* Real-scene picture container */}
                <div className="relative h-36 w-full overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={route.imageUrl}
                    alt={route.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Subtle dark gradient overlay to make tags readable */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 pt-8 flex items-end justify-between">
                    <div className="flex flex-wrap gap-1">
                      {route.vibeTags.map((tag) => (
                        <span 
                          key={tag}
                          className="text-[9px] font-extrabold bg-white/20 backdrop-blur-md text-white px-2 py-0.5 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center space-x-1.5 text-white">
                      <span className="text-[10px] font-extrabold">吸引度:</span>
                      <div className="flex items-center space-x-0.5 text-rose-400 bg-black/40 px-1.5 py-0.5 rounded-full backdrop-blur-xs">
                        <Heart className="w-2.5 h-2.5 fill-current" />
                        <span className="text-[9px] font-black">{route.scorePercent}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Top-left Index Badge */}
                  <div className="absolute top-2.5 left-2.5 bg-brand-500/95 text-white font-display text-[9px] font-extrabold px-2 py-0.5 rounded-md shadow-sm">
                    路线 {idx + 1}
                  </div>

                  {/* Top-right Info Pill */}
                  <div className="absolute top-2.5 right-2.5 bg-black/55 backdrop-blur-md text-white text-[8px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                    <span>{route.distance.replace(/[\u4e00-\u9fa5]/g, "").split(/\s+/)[0].trim()}</span>
                    <span className="text-white/30">|</span>
                    <span>{route.time.replace(/小时/g, "h").replace(/分钟/g, "m").replace(/[\u4e00-\u9fa5]/g, "").split(/\s+/)[0].trim()}</span>
                    <span className="text-white/30">|</span>
                    <span className="text-brand-300">
                      {route.spend.includes("¥") 
                        ? (route.spend.match(/^(¥\s*\d+\s*-\s*¥\s*\d+|¥\s*\d+)/)?.[0] || route.spend.replace(/[\u4e00-\u9fa5]/g, "").split(/\s+/)[0]).trim()
                        : route.spend.replace(/[\u4e00-\u9fa5]/g, "").split(/\s+/)[0].trim()
                      }
                    </span>
                  </div>
                </div>

                {/* Info Text Area */}
                <div className="p-3.5 space-y-3 flex-1">
                  {/* Title & Description */}
                  <div className="space-y-1">
                    <h3 className="text-xs font-black text-gray-900 group-hover:text-brand-600 transition-colors">
                      {route.name}
                    </h3>
                    <p className="text-[10px] text-gray-400 leading-relaxed">
                      {route.desc}
                    </p>
                  </div>

                  {/* Specific Locations Passed (路线经过的具体地点) */}
                  <div className="bg-slate-50 p-2 rounded-xl space-y-1 border border-gray-100">
                    <span className="text-[8px] font-extrabold text-gray-400 flex items-center gap-1 uppercase tracking-wider">
                      <MapPin className="w-2.5 h-2.5 text-brand-500" />
                      <span>路线经过具体地点 (Route Points)</span>
                    </span>
                    <p className="text-[10px] font-bold text-gray-700 pl-3.5 truncate">
                      {route.spots}
                    </p>
                  </div>

                  {/* Photo Spots & Photograph Suggestion Section */}
                  <div className="space-y-1.5 pt-0.5">
                    <div className="flex items-center space-x-1.5">
                      <Camera className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span className="text-[9px] font-black text-gray-600">
                        核心拍照机位: <span className="text-gray-900 font-bold">{route.highlight}</span>
                      </span>
                    </div>

                    {/* Highly Emphasized Photo Suggestion (一句话拍照建议 - 重点突出) */}
                    <div className="bg-amber-50/70 border-l-[3px] border-amber-400 p-2 rounded-r-xl">
                      <div className="text-[8px] font-black text-amber-800 tracking-wider uppercase mb-0.5">
                        💡 独家出片美学建议 (Pro Photography Guide)
                      </div>
                      <p className="text-[10px] font-bold text-amber-950 leading-relaxed">
                        {route.photoTip}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Go walk action strip */}
                <div className="border-t border-gray-50 p-2 bg-slate-50/50 flex justify-end items-center px-4 group-hover:bg-brand-50/10 transition-colors">
                  <span className="text-[9px] text-brand-600 font-black flex items-center gap-0.5">
                    <span>开启这条漫步路线</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Bottom Custom Input & Editor bar (最下方可以自己编辑 + Inline Filter tray) */}
      <div className="absolute bottom-4 inset-x-4 z-40 flex flex-col gap-2">
        
        {/* Inline Filters panel - opens beautifully on toggle */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="bg-white rounded-2xl p-3 shadow-xl border border-gray-100 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-gray-50 pb-1.5">
                <span className="text-[10px] font-black text-gray-800 flex items-center gap-1">
                  <Sliders className="w-3.5 h-3.5 text-brand-600" />
                  <span>微调路程与预算标准</span>
                </span>
                <button
                  onClick={() => setShowFilters(false)}
                  className="text-[9px] font-extrabold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full"
                >
                  确定
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Distance Option Selector */}
                <div className="space-y-1">
                  <span className="text-[8px] font-extrabold text-gray-400 tracking-wider block uppercase">
                    🏃 漫步距离 (Distance)
                  </span>
                  <div className="flex bg-slate-50 p-0.5 rounded-lg border border-gray-100">
                    {(["near", "medium", "far"] as const).map((dist) => (
                      <button
                        key={dist}
                        onClick={() => setDistance(dist)}
                        className={`flex-1 text-[9px] font-bold py-1 rounded-md transition-all cursor-pointer ${
                          distance === dist
                            ? "bg-brand-500 text-white shadow-xs"
                            : "text-gray-500 hover:bg-slate-100"
                        }`}
                      >
                        {dist === "near" ? "近" : dist === "medium" ? "中" : "远"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Budget Option Selector */}
                <div className="space-y-1">
                  <span className="text-[8px] font-extrabold text-gray-400 tracking-wider block uppercase">
                    💰 预算范围 (Budget)
                  </span>
                  <div className="flex bg-slate-50 p-0.5 rounded-lg border border-gray-100">
                    {(["low", "medium", "high"] as const).map((bud) => (
                      <button
                        key={bud}
                        onClick={() => setBudget(bud)}
                        className={`flex-1 text-[9px] font-bold py-1 rounded-md transition-all cursor-pointer ${
                          budget === bud
                            ? "bg-brand-500 text-white shadow-xs"
                            : "text-gray-500 hover:bg-slate-100"
                        }`}
                      >
                        {bud === "low" ? "低" : bud === "medium" ? "中" : "高"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Mood Fine-Tune section right above input bar */}
        <div className="bg-white/95 backdrop-blur-md p-2 px-3 rounded-2xl border border-gray-100/80 shadow-md">
          <div className="flex flex-row flex-nowrap overflow-x-auto gap-2 pb-1 max-w-full shrink-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {[
              { text: "更安静一点 ☕", value: "更安静一点" },
              { text: "经典复古咖啡 🟤", value: "经典复古咖啡" },
              { text: "夜间霓虹光影 🌃", value: "夜间霓虹光影" },
              { text: "多巴胺撞色活力 🎨", value: "多巴胺撞色活力" }
            ].map((tag) => (
              <button
                key={tag.value}
                onClick={() => handlePresetQuery(tag.value)}
                className={`text-[10px] font-bold px-3.5 py-1.5 rounded-full transition-all cursor-pointer border whitespace-nowrap shrink-0 shadow-3xs ${
                  activeQuery === tag.value 
                    ? "bg-brand-50 border-brand-300 text-brand-600 font-extrabold"
                    : "bg-slate-50 hover:bg-slate-100 border-gray-100 text-gray-600"
                }`}
              >
                {tag.text}
              </button>
            ))}
          </div>
        </div>

        {/* Input Text Box Bar */}
        <div className="bg-white/95 backdrop-blur-md p-2 rounded-2xl shadow-xl border border-gray-100/80 flex items-center justify-between gap-2">
          {/* Sliders filter trigger in bottom-left */}
          <button
            id="btn-toggle-route-inline-filters"
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2.5 rounded-xl transition-all cursor-pointer shrink-0 ${
              showFilters ? "bg-brand-50 text-brand-600" : "bg-slate-50 text-gray-500 hover:text-gray-800 hover:bg-slate-100"
            }`}
          >
            <Sliders className="w-4 h-4" />
          </button>

          {/* Text input, reusing placeholder adjusted per request (e.g., "更安静一点" as a suggestion) */}
          <input
            type="text"
            placeholder="输入新要求，调整路线"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                e.preventDefault();
                setActiveQuery(inputText.trim());
              }
            }}
            enterKeyHint="search"
            inputMode="text"
            autoComplete="off"
            aria-label="输入新要求，调整路线"
            className="flex-1 min-w-0 text-base sm:text-xs py-2 bg-transparent border-none outline-none text-gray-800 placeholder-gray-400 font-bold"
          />

          {/* Search Action submit */}
          <button
            id="btn-submit-route-query"
            onClick={() => setActiveQuery(inputText.trim())}
            aria-label="按新要求调整路线"
            className="w-8 h-8 rounded-full bg-brand-500 hover:bg-brand-600 text-white flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-sm"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Share Toast Notification Popup */}
      <AnimatePresence>
        {showShareToast && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-slate-900/95 text-white text-[10px] font-black px-4 py-2.5 rounded-xl z-50 flex items-center space-x-1.5 shadow-xl whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>已成功复制分享链接！快分享给好友吧 🚀</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
