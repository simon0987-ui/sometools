import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Route, RoutePOI, SimulatedUser } from "../types";
import { 
  MapPin, 
  Navigation, 
  CheckCircle2, 
  Sparkles,
  Camera,
  X,
  MessageSquare,
  Maximize2,
  Minimize2,
  Coffee, 
  Book, 
  ShoppingBag, 
  Palette, 
  Wine, 
  Utensils, 
  Store,
  Compass,
  Music,
  ChevronLeft
} from "lucide-react";

export function getPOICategoryIcon(category: string = "", name: string = "") {
  const cat = (category || "").toLowerCase();
  const n = (name || "").toLowerCase();
  
  if (cat.includes("咖啡") || cat.includes("tea") || n.includes("coffee") || n.includes("咖啡") || n.includes("茶")) {
    return Coffee;
  }
  if (cat.includes("书") || cat.includes("阅读") || n.includes("书") || n.includes("book") || n.includes("多云")) {
    return Book;
  }
  if (cat.includes("买手") || cat.includes("店") || cat.includes("市集") || cat.includes("商场") || n.includes("店") || n.includes("shop") || n.includes("mart")) {
    return ShoppingBag;
  }
  if (cat.includes("艺术") || cat.includes("美术") || cat.includes("画廊") || n.includes("美") || n.includes("艺") || n.includes("gallery")) {
    return Palette;
  }
  if (cat.includes("酒") || cat.includes("bar") || n.includes("酒") || n.includes("bar") || n.includes("pub")) {
    return Wine;
  }
  if (cat.includes("戏") || cat.includes("影") || cat.includes("剧") || n.includes("剧") || n.includes("cinema") || n.includes("theater")) {
    return Music;
  }
  if (cat.includes("餐") || cat.includes("食") || n.includes("餐") || n.includes("bistro") || n.includes("eat")) {
    return Utensils;
  }
  return Store;
}

interface MenuItem {
  name: string;
  price: number;
  desc: string;
}

export function getShopMenu(category: string = "", name: string = ""): MenuItem[] {
  const cat = (category || "").toLowerCase();
  const n = (name || "").toLowerCase();
  
  if (cat.includes("咖啡") || cat.includes("tea") || n.includes("coffee") || n.includes("咖啡") || n.includes("茶")) {
    return [
      { name: "招牌生椰拿铁 (Iced)", price: 28, desc: "精选日晒耶加，香浓椰乳与醇厚深烘豆完美碰撞" },
      { name: "经典冷萃咖啡 (Cold Brew)", price: 24, desc: "慢品清爽去暑，口感带有柑橘与微甜坚果尾韵" },
      { name: "桂花酒酿冰燕麦拿铁", price: 32, desc: "桂花清甜与传统酒酿的微醺交织，融合燕麦奶" }
    ];
  }
  if (cat.includes("书") || cat.includes("阅读") || n.includes("书") || n.includes("book") || n.includes("多云")) {
    return [
      { name: "独立书刊单人阅览券 + 伴手礼", price: 15, desc: "包含全天特设安静阅读席位，附赠限量明信片与徽章" },
      { name: "漫游精选·图书盲盒", price: 49, desc: "用牛皮纸和封蜡包装的惊喜好书，伴你漫步精神世界" },
      { name: "慢时光·英式单人红茶套餐", price: 38, desc: "一壶暖热伯爵红茶，配英式黄油酥饼两枚" }
    ];
  }
  if (cat.includes("买手") || cat.includes("店") || cat.includes("市集") || cat.includes("商场") || n.includes("店") || n.includes("shop") || n.includes("mart")) {
    return [
      { name: "原创插画师艺术明信片套组", price: 25, desc: "一套6张，描绘本街区最具情调的角落" },
      { name: "漫游限定线香·「梧桐雨后」", price: 58, desc: "前调佛手柑，中调雨水与落叶木质调，后调檀香" },
      { name: "手工针织复古撞色漫游斜挎包", price: 88, desc: "撞色毛线纯手工编织，大小刚好能装下随身手账" }
    ];
  }
  if (cat.includes("艺术") || cat.includes("美术") || cat.includes("画廊") || n.includes("美") || n.includes("艺") || n.includes("gallery")) {
    return [
      { name: "当代先锋特展单人门票", price: 50, desc: "含现场导览折页、一杯特调无酒精气泡饮" },
      { name: "展览限定联名高能帆布包", price: 59, desc: "厚磅原色帆布，极简黑色印字，街拍吸睛利器" },
      { name: "创意手作丝网版画单人体验", price: 98, desc: "专业老师指导，用15分钟亲手印制专属的漫游包袋" }
    ];
  }
  if (cat.includes("酒") || cat.includes("bar") || n.includes("酒") || n.includes("bar") || n.includes("pub")) {
    return [
      { name: "招牌自酿精酿·「夏夜梧桐」", price: 38, desc: "淡色艾尔，加入少许野生桂花与蜜桃酿造，清新好入口" },
      { name: "特调鸡尾酒·「微醺暮色」", price: 68, desc: "金酒基底搭配西柚、玫瑰和汤力水，渐变落日粉色" },
      { name: "佐酒香脆松露薯条拼盘", price: 45, desc: "现炸粗薯淋上手工黑松露油与帕玛森干酪碎" }
    ];
  }
  if (cat.includes("餐") || cat.includes("食") || n.includes("餐") || n.includes("bistro") || n.includes("eat")) {
    return [
      { name: "招牌黑松露野菌奶油意面", price: 68, desc: "浓郁黑松露奶油酱包裹劲道意面，配现刨帕玛森干酪" },
      { name: "主厨红酒慢炖小牛膝单人餐", price: 128, desc: "勃艮第红酒煨炖数小时，口感软烂入味，配手工土豆泥" },
      { name: "焦糖熔岩巧克力蛋糕配冰淇淋", price: 38, desc: "切开后浓郁的纯黑巧克力缓缓流出，冰火交融" }
    ];
  }
  return [
    { name: "当日漫游招牌自提套餐", price: 45, desc: "精品推荐组合餐品，包含店铺当天最具人气的主题好物" },
    { name: "本站特供·心动挂饰盲盒", price: 30, desc: "随机抽取一款原创设计，见证这趟城市漫游的奇妙缘分" }
  ];
}

interface InteractiveMapProps {
  route: Route;
  currentPOIIndex: number;
  onSelectPOI: (index: number) => void;
  onCheckIn: (poi: RoutePOI) => void;
  onChatWithUser: (user: SimulatedUser) => void;
  isMapExpanded: boolean;
  setIsMapExpanded: (expanded: boolean) => void;
  onResetMood: () => void;
  walkProgress: number;
  setWalkProgress: (progress: number | ((prev: number) => number)) => void;
  isRouteStarted: boolean;
  onStartRoute: () => void;
}

export default function InteractiveMap({
  route,
  currentPOIIndex,
  onSelectPOI,
  onCheckIn,
  onChatWithUser,
  isMapExpanded,
  setIsMapExpanded,
  onResetMood,
  walkProgress,
  setWalkProgress,
  isRouteStarted,
  onStartRoute
}: InteractiveMapProps) {
  const [visitedPOIs, setVisitedPOIs] = useState<string[]>([]);
  const [activeCameraPoiIdx, setActiveCameraPoiIdx] = useState<number | null>(null);
  const [activeShopDetailPoiIdx, setActiveShopDetailPoiIdx] = useState<number | null>(null);
  const [showOrderSuccess, setShowOrderSuccess] = useState<boolean>(false);
  const [lastOrderedShop, setLastOrderedShop] = useState<string>("");

  // Auto-mark current POI as visited when selected
  useEffect(() => {
    if (!isRouteStarted) {
      setVisitedPOIs([]);
      return;
    }
    if (route.pois[currentPOIIndex]) {
      const poi = route.pois[currentPOIIndex];
      if (!visitedPOIs.includes(poi.id)) {
        setVisitedPOIs(prev => [...prev, poi.id]);
      }
    }
  }, [currentPOIIndex, route.pois, visitedPOIs, isRouteStarted]);

  const getPOIPosition = (index: number, total: number) => {
    if (total <= 1) return { x: 150, y: 110 };
    const coords = [
      { x: 50, y: 55 },   
      { x: 140, y: 125 }, 
      { x: 260, y: 85 }, 
      { x: 190, y: 175 }  
    ];
    return coords[index % coords.length];
  };

  const poisCount = route.pois.length;
  const positions = route.pois.map((_, i) => getPOIPosition(i, poisCount));

  const getWalkerPosition = () => {
    if (poisCount === 0) return { x: 150, y: 150 };
    if (poisCount === 1) return positions[0];

    const segmentCount = poisCount - 1;
    const progressPerSegment = 100 / segmentCount;
    
    const segmentIndex = Math.min(
      Math.floor(walkProgress / progressPerSegment),
      segmentCount - 1
    );
    
    const segmentProgress = (walkProgress - segmentIndex * progressPerSegment) / progressPerSegment;
    
    const p1 = positions[segmentIndex];
    const p2 = positions[segmentIndex + 1];
    
    return {
      x: p1.x + (p2.x - p1.x) * segmentProgress,
      y: p1.y + (p2.y - p1.y) * segmentProgress
    };
  };

  const walkerPos = getWalkerPosition();

  // Smoothly interpolate walkProgress towards target based on currentPOIIndex when not slider dragging
  useEffect(() => {
    if (!isRouteStarted) {
      setWalkProgress(0);
      return;
    }
    if (poisCount <= 1) {
      setWalkProgress(100);
      return;
    }
    const targetProgress = (currentPOIIndex / (poisCount - 1)) * 100;
    
    let animationFrame: number;
    const animate = () => {
      setWalkProgress((prev) => {
        const diff = targetProgress - prev;
        if (Math.abs(diff) < 0.5) {
          return targetProgress;
        }
        return prev + diff * 0.12;
      });
      animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [currentPOIIndex, poisCount, isRouteStarted]);

  const getPathD = () => {
    if (positions.length < 2) return "";
    let d = `M ${positions[0].x} ${positions[0].y}`;
    for (let i = 1; i < positions.length; i++) {
      const p1 = positions[i - 1];
      const p2 = positions[i];
      const cx1 = p1.x + (p2.x - p1.x) * 0.5;
      const cy1 = p1.y;
      const cx2 = p1.x + (p2.x - p1.x) * 0.5;
      const cy2 = p2.y;
      d += ` C ${cx1} ${cy1}, ${cx2} ${cy2}, ${p2.x} ${p2.y}`;
    }
    return d;
  };

  const getActiveUsersOnMap = () => {
    const mapUsers: { user: SimulatedUser; x: number; y: number }[] = [];
    route.pois.forEach((poi, poiIdx) => {
      const p = positions[poiIdx];
      poi.simulatedUsers.forEach((u, uIdx) => {
        const angle = (uIdx * 180 + 45) * (Math.PI / 180);
        const radius = 22; 
        mapUsers.push({
          user: u,
          x: p.x + Math.cos(angle) * radius,
          y: p.y + Math.sin(angle) * radius
        });
      });
    });
    return mapUsers;
  };

  const mapUsers = getActiveUsersOnMap();

  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">




      {/* Map Visual Stage */}
      <div className="flex-1 relative bg-brand-50/10 p-2 overflow-hidden">
        {/* Map Expand / Collapse Button Overlay */}
        <button
          onClick={() => setIsMapExpanded(!isMapExpanded)}
          className="absolute top-3 right-3 bg-white/95 backdrop-blur-md hover:bg-white text-gray-700 p-2 rounded-full shadow-lg border border-gray-100 z-30 flex items-center justify-center transition-all cursor-pointer"
        >
          {isMapExpanded ? (
            <Minimize2 className="w-3.5 h-3.5 text-brand-600 animate-pulse" />
          ) : (
            <Maximize2 className="w-3.5 h-3.5 text-brand-600 animate-pulse" />
          )}
        </button>

        {/* Floating camera moments popup modal overlay */}
        <AnimatePresence>
          {activeCameraPoiIdx !== null && (() => {
            const selectedPoi = route.pois[activeCameraPoiIdx];
            return (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 15 }}
                className="absolute inset-x-3.5 top-14 bottom-22 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-rose-100 z-40 p-4 flex flex-col justify-between"
              >
                {/* Header */}
                <div className="flex justify-between items-start border-b border-rose-50 pb-2">
                  <div>
                    <span className="text-[9px] bg-rose-50 text-rose-500 font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit">
                      <Camera className="w-2.5 h-2.5" /> 现场出片实况
                    </span>
                    <h3 className="text-xs font-bold text-gray-800 mt-1 truncate max-w-[200px]">
                      {selectedPoi.name}
                    </h3>
                  </div>
                  <button
                    onClick={() => setActiveCameraPoiIdx(null)}
                    className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Moments Scroller list */}
                <div className="flex-1 overflow-y-auto py-2.5 space-y-3 pr-1">
                  {selectedPoi.simulatedUsers.map((user, uidx) => {
                    const localPhotos = [
                      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=400",
                      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400",
                      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=400"
                    ];
                    const photoUrl = localPhotos[(uidx + activeCameraPoiIdx) % localPhotos.length];
                    const textNotes = [
                      `在这个温暖的角落，拿铁的拉花配上梧桐树影，整个人都被瞬间治愈了。推荐大家用胶片滤镜拍，非常有故事感。✨`,
                      `打卡这个黄金视角！夕阳打在墙面上，整条街道都被镶上了金边，氛围感绝了，同频的朋友快来碰杯！🍷`,
                      `安静的氛围，很适合慢条斯理地挑选自己心仪的作品。光线微暗但恰到好处，穿搭首推米白色系！🧥`
                    ];
                    const note = textNotes[(uidx + activeCameraPoiIdx) % textNotes.length];

                    return (
                      <div key={user.uid} className="bg-slate-50/50 p-2.5 rounded-xl border border-gray-100 flex flex-col gap-2">
                        {/* User Profile */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1.5 cursor-pointer" onClick={() => onChatWithUser(user)}>
                            <img
                              src={user.avatar}
                              alt={user.username}
                              className="w-6 h-6 rounded-full object-cover border border-white"
                            />
                            <div>
                              <span className="text-[10px] font-bold text-gray-800 hover:text-brand-600 block leading-tight">{user.username}</span>
                              <span className="text-[8px] text-gray-400 block leading-none">{user.lastActive}打卡过</span>
                            </div>
                          </div>
                          
                          <button
                            onClick={() => onChatWithUser(user)}
                            className="bg-brand-50 hover:bg-brand-100 text-brand-600 px-2 py-0.5 rounded-md text-[8px] font-bold flex items-center space-x-0.5 cursor-pointer"
                          >
                            <MessageSquare className="w-2.5 h-2.5" />
                            <span>去私聊</span>
                          </button>
                        </div>

                        {/* Image + Text */}
                        <div className="flex gap-2">
                          <img
                            src={photoUrl}
                            alt="spot review"
                            className="w-14 h-14 object-cover rounded-lg shrink-0 border border-gray-100 shadow-3xs"
                            referrerPolicy="no-referrer"
                          />
                          <p className="text-[9px] text-gray-600 leading-normal line-clamp-3">
                            {note}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Footer action */}
                <div className="border-t border-rose-50 pt-2 flex justify-between items-center text-[10px]">
                  <span className="text-gray-400">
                    💡 点击用户头像可直接发起私聊
                  </span>
                  <button
                    onClick={() => {
                      onCheckIn(selectedPoi);
                      setActiveCameraPoiIdx(null);
                    }}
                    className="bg-rose-500 hover:bg-rose-600 text-white px-2.5 py-1 rounded-lg font-bold shadow-xs flex items-center space-x-1 cursor-pointer text-[9px]"
                  >
                    <Camera className="w-3 h-3" />
                    <span>我也发一张</span>
                  </button>
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>

        {/* Floating shop details and ordering popup modal overlay */}
        <AnimatePresence>
          {activeShopDetailPoiIdx !== null && (() => {
            const selectedPoi = route.pois[activeShopDetailPoiIdx];
            const menuItems = getShopMenu(selectedPoi.category, selectedPoi.name);
            const IconComponent = getPOICategoryIcon(selectedPoi.category, selectedPoi.name);
            return (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 15 }}
                className="absolute inset-x-3.5 top-14 bottom-22 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-brand-100 z-40 p-4 flex flex-col justify-between"
              >
                {/* Header */}
                <div className="flex justify-between items-start border-b border-brand-50 pb-2.5">
                  <div className="flex items-start space-x-2.5">
                    <div className="p-2 bg-brand-50 text-brand-600 rounded-xl mt-0.5">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[9px] bg-brand-50 text-brand-600 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider block w-fit">
                        {selectedPoi.category || "时尚美学空间"}
                      </span>
                      <h3 className="text-xs font-bold text-gray-800 mt-1 max-w-[180px] leading-tight">
                        {selectedPoi.name}
                      </h3>
                      <p className="text-[9px] text-gray-400 mt-0.5 truncate max-w-[180px]">
                        📍 {selectedPoi.address}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveShopDetailPoiIdx(null)}
                    className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Body/Shop Items Menu */}
                <div className="flex-1 overflow-y-auto py-2.5 space-y-3">
                  <div className="p-2 bg-brand-50/20 rounded-xl border border-brand-100/10">
                    <p className="text-[9.5px] text-gray-500 leading-normal italic">
                      “{selectedPoi.reason}”
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-extrabold text-gray-400 tracking-wider uppercase">
                      🛒 专属推荐商品 & 直接下单
                    </h4>
                    
                    <div className="space-y-1.5">
                      {menuItems.map((item, itemIdx) => (
                        <div
                          key={`item-${itemIdx}`}
                          className="bg-white p-2.5 rounded-xl border border-gray-100 hover:border-brand-200 transition-all flex items-center justify-between"
                        >
                          <div className="flex-1 min-w-0 mr-2">
                            <h5 className="text-[10.5px] font-bold text-gray-800 truncate">{item.name}</h5>
                            <p className="text-[8.5px] text-gray-400 truncate mt-0.5">{item.desc}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-xs font-extrabold text-brand-600 block">¥{item.price}</span>
                            <button
                              id={`btn-order-item-${itemIdx}`}
                              onClick={() => {
                                setLastOrderedShop(selectedPoi.name);
                                setShowOrderSuccess(true);
                                setActiveShopDetailPoiIdx(null);
                              }}
                              className="bg-brand-500 hover:bg-brand-600 text-white font-bold px-2 py-0.5 rounded-md text-[8.5px] transition-all mt-1 cursor-pointer"
                            >
                              下单
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer action */}
                <div className="border-t border-brand-50 pt-2 flex justify-between items-center">
                  <button
                    onClick={() => {
                      setActiveShopDetailPoiIdx(null);
                      setActiveCameraPoiIdx(activeShopDetailPoiIdx);
                    }}
                    className="flex items-center space-x-1 text-[9px] text-rose-500 hover:text-rose-600 font-bold bg-rose-50 px-2 py-1 rounded-lg"
                  >
                    <Camera className="w-3 h-3" />
                    <span>查看本店精彩现场 ({selectedPoi.simulatedUsers.length})</span>
                  </button>
                  <button
                    onClick={() => {
                      if (!isRouteStarted) {
                        onStartRoute();
                      } else {
                        onCheckIn(selectedPoi);
                      }
                      setActiveShopDetailPoiIdx(null);
                    }}
                    className="bg-brand-50 hover:bg-brand-100 text-brand-600 px-2.5 py-1 rounded-lg font-bold text-[9px] cursor-pointer"
                  >
                    {!isRouteStarted ? "开始路线" : "拍照记录"}
                  </button>
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>

        {/* Order Success Toast overlay */}
        <AnimatePresence>
          {showOrderSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: -30 }}
              className="absolute inset-x-8 top-1/3 bg-slate-900/95 backdrop-blur-md text-white p-6 rounded-3xl shadow-2xl z-50 text-center border border-white/10 flex flex-col items-center justify-center space-y-4"
            >
              <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xl animate-bounce">
                ✓
              </div>
              <div>
                <h4 className="text-sm font-bold font-display">下单交易成功！</h4>
                <p className="text-[10px] text-slate-300 mt-1 leading-normal">
                  已成功向 <strong>{lastOrderedShop}</strong> 发起美学漫游预订。餐品/商品正在准备中，到店出示预订码即可自提。
                </p>
              </div>
              <button
                onClick={() => setShowOrderSuccess(false)}
                className="bg-brand-500 hover:bg-brand-600 text-white font-bold py-1.5 px-6 rounded-xl text-[10px] transition-all cursor-pointer"
              >
                太棒了
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#0fa47a_1px,transparent_1px),linear-gradient(to_bottom,#0fa47a_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        <div className="absolute top-1/4 left-1/3 w-36 h-20 bg-green-100/50 rounded-[40px] rotate-12 blur-xs -z-10" />
        <div className="absolute bottom-1/3 right-1/4 w-40 h-24 bg-green-100/40 rounded-[60px] -rotate-45 blur-xs -z-10" />
        
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" xmlns="http://www.w3.org/2000/svg">
          <path d="M-50,220 C100,200 150,320 280,300 C400,280 450,400 600,380" fill="none" stroke="#2563eb" strokeWidth="24" strokeLinecap="round" />
        </svg>

        {/* Real Interactive Map SVG */}
        <svg
          className="w-full h-full min-h-[200px]"
          viewBox="0 0 320 230"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Connecting Path */}
          <path
            d={getPathD()}
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="4"
            strokeLinecap="round"
          />
          
          {/* Walking Glowing Track */}
          <path
            d={getPathD()}
            fill="none"
            stroke="#0fa47a"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="6,4"
          />

          {/* Render Active POI connection circles and lines */}
          {positions.map((p, idx) => {
            const isPOISelected = idx === currentPOIIndex;
            const isVisited = visitedPOIs.includes(route.pois[idx].id);
            return (
              <g 
                key={`poi-g-${idx}`} 
                className="cursor-pointer group/node" 
                onClick={() => {
                  onSelectPOI(idx);
                  if (isMapExpanded) {
                    setActiveShopDetailPoiIdx(idx);
                  }
                }}
              >
                {/* Active Indicator Ring */}
                {isPOISelected && (
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="16"
                    fill="#0fa47a"
                    fillOpacity="0.15"
                    className="animate-ping"
                  />
                )}
                
                {/* Node Base Pin */}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="10"
                  fill={isPOISelected ? "#0fa47a" : isVisited ? "#14b8a6" : "#64748b"}
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  className="shadow-sm transition-all group-hover/node:scale-110"
                />

                {/* Number inside pin */}
                <text
                  x={p.x}
                  y={p.y + 3}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="9.5"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                >
                  {idx + 1}
                </text>

                {/* Camera Pin Icon directly on the map (Pink Coral pulse badge) */}
                <g
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isMapExpanded) {
                      setIsMapExpanded(true);
                    }
                    setActiveCameraPoiIdx(idx);
                  }}
                  className="cursor-pointer group/cam"
                >
                  <circle
                    cx={p.x + 15}
                    cy={p.y - 14}
                    r="9.5"
                    fill="#f43f5e"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    className="shadow-md transition-all group-hover/cam:scale-125 animate-pulse"
                  />
                  {/* Miniature Camera Symbol */}
                  <g transform={`translate(${p.x + 10.5}, ${p.y - 18.5}) scale(0.38)`}>
                    <path
                      d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1 2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
                      fill="#ffffff"
                    />
                    <circle cx="12" cy="13" r="4" fill="#ffffff" />
                  </g>
                </g>

                {/* POI Label Bubble */}
                <foreignObject
                  x={p.x - 50}
                  y={p.y - 31}
                  width="100"
                  height="18"
                >
                  <div className="flex justify-center w-full">
                    <div className={`px-2 py-0.5 rounded-md text-[9px] font-bold shadow-xs truncate max-w-full text-center tracking-tight transition-all border ${
                      isPOISelected
                        ? "bg-brand-500 text-white border-brand-400 scale-105"
                        : "bg-white text-gray-700 border-gray-200"
                    }`}>
                      {route.pois[idx].name}
                    </div>
                  </div>
                </foreignObject>
              </g>
            );
          })}

          {/* Simulated Nearby Users Bubble Markers */}
          {mapUsers.map(({ user, x, y }) => (
            <g
              key={`user-map-${user.uid}`}
              className="cursor-pointer group"
              onClick={(e) => {
                e.stopPropagation();
                onChatWithUser(user);
              }}
            >
              <circle
                cx={x}
                cy={y}
                r="11"
                fill="#ffffff"
                stroke="#0fa47a"
                strokeWidth="1.5"
                className="shadow-xs transition-transform hover:scale-125"
              />
              <clipPath id={`clip-${user.uid}`}>
                <circle cx={x} cy={y} r="9.5" />
              </clipPath>
              <image
                href={user.avatar}
                x={x - 9.5}
                y={y - 9.5}
                width="19"
                height="19"
                clipPath={`url(#clip-${user.uid})`}
                referrerPolicy="no-referrer"
              />
              <circle
                cx={x + 7}
                cy={y - 7}
                r="4.5"
                fill="#ffa07a"
                stroke="#ffffff"
                strokeWidth="1"
              />
            </g>
          ))}

          {/* User's Walking Avatar Marker */}
          <g transform={`translate(${walkerPos.x}, ${walkerPos.y})`}>
            <circle cx="0" cy="0" r="14" fill="#0fa47a" fillOpacity="0.2" className="animate-pulse" />
            <circle cx="0" cy="0" r="22" fill="#0fa47a" fillOpacity="0.08" className="animate-ripple" />
            <circle cx="0" cy="0" r="10" fill="#0fa47a" stroke="#ffffff" strokeWidth="2" />
            <g transform="rotate(-45)">
              <polygon points="0,-7 4,3 0,1 -4,3" fill="#ffffff" />
            </g>
          </g>
        </svg>

      </div>

      {/* POI Quick Navigation footer slider - with category icons and Reset Vibe button */}
      <div className="bg-white p-3 border-t border-gray-100 flex items-center justify-between gap-2 overflow-x-auto shrink-0 shadow-inner">
        <div className="flex space-x-2 w-full">

          {route.pois.map((poi, idx) => {
            const isPOISelected = idx === currentPOIIndex;
            const isVisited = visitedPOIs.includes(poi.id);
            const IconComponent = getPOICategoryIcon(poi.category, poi.name);
            return (
              <button
                key={`footer-nav-${poi.id}`}
                id={`btn-poi-nav-${idx}`}
                onClick={() => {
                  onSelectPOI(idx);
                  if (poisCount > 1) {
                    setWalkProgress((idx / (poisCount - 1)) * 100);
                  }
                  if (isMapExpanded) {
                    setActiveShopDetailPoiIdx(idx);
                  }
                }}
                className={`flex-1 min-w-[100px] p-2 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between shrink-0 ${
                  isPOISelected
                    ? "border-brand-500 bg-brand-50 text-brand-700"
                    : isVisited
                    ? "border-emerald-200 bg-emerald-50/40 text-emerald-800"
                    : "border-gray-100 bg-white text-gray-500"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center space-x-1">
                    <span className="text-[9px] font-bold bg-white px-1.5 py-0.5 rounded-full shadow-2xs border border-gray-100">
                      {idx + 1}
                    </span>
                    {isVisited && <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" />}
                  </div>
                  <div className={`p-1 rounded-lg ${isPOISelected ? "bg-brand-100 text-brand-600" : "bg-gray-100 text-gray-500"}`}>
                    <IconComponent className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="text-[11px] font-bold truncate mt-1 w-full">{poi.name}</div>
                <div className="text-[9px] text-gray-400 truncate w-full">{poi.category}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
