import React, { useState, useEffect } from "react";
import { Route, RoutePOI } from "../types";
import { ArrowLeft, Sparkles, Image, Check, Heart, HelpCircle, Tag, Wand2 } from "lucide-react";

interface PublishMomentProps {
  route: Route;
  poi?: RoutePOI;
  mood: string;
  initialPhoto?: string;
  onBack: () => void;
  onPublish: (content: string, imageUrl: string) => void;
}

const photoOptions = [
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&q=80&w=400"
];

export default function PublishMoment({
  route,
  poi,
  mood,
  initialPhoto,
  onBack,
  onPublish
}: PublishMomentProps) {
  const [content, setContent] = useState("");
  const [selectedPhoto, setSelectedPhoto] = useState(photoOptions[0]);
  const [isAIEnhancing, setIsAIEnhancing] = useState(false);

  // Generate automated draft copy based on mood and POI
  const generateDraft = () => {
    const spotName = poi ? `「${poi.name}」` : "这条安静的街道";
    const keywordString = poi ? poi.copywriteKeywords.map(k => `#${k}`).join(" ") : `#城市漫游`;
    
    const drafts: Record<string, string> = {
      "法式复古": `在城市的梧桐树下，捕捉到了经典的法式复古感。来到了 ${spotName}，斑驳的光影、墨绿色的吧台与我的驼色风衣绝配。随手一拍都像是巴黎街头的复古电影分镜。 ${keywordString} #法式复古 #每日OOTD #主页出片`,
      "日系轻复古": `特别享受这种带有颗粒感和温度的日系胶片色调。在 ${spotName} 的窗前放空，原木质感和绿植在镜头里特别温柔。瓦片上的落日斜晖，治愈感直接拉满。 ${keywordString} #日系轻复古 #慢时光 #温暖胶片`,
      "极简冷淡": `用几何线条和黑白光影重新解构这座城市。在 ${spotName} 记录下几何旋转楼梯和混凝土清水质感，极致干净。这种不着修饰的高级冷淡风太适合我的主页排版了。 ${keywordString} #极简冷淡 #极简美学 #高级排版`,
      "街头潮酷": `发现一处工业感十足的重金属圣地！在 ${spotName} 的镜面折射和冷调霓虹旁，按下了快门。冷色调配上我的高街黑工装，自带赛博朋克先锋气质。 ${keywordString} #街头潮酷 #先锋街拍 #时装大片`,
      "多米诺多巴胺": `今天的主页由多巴胺明亮色块承包！在 ${spotName} 偶遇了一整面涂鸦艺术墙和高饱和度彩门。亮丽的色彩拼接让人瞬间心情明亮，快来收集这抹城市活力！ ${keywordString} #多巴胺出片 #活力色彩 #元气满满`
    };

    return drafts[mood] || `今天沿着【${route.routeName}】走走逛逛，打卡了 ${spotName}，体验极佳！极力推荐给同样想来探秘的朋友。 ${keywordString}`;
  };

  useEffect(() => {
    setContent(generateDraft());
    if (initialPhoto) {
      setSelectedPhoto(initialPhoto);
    } else if (poi) {
      // Pick a photo that correlates with the POI index to give realistic feel
      const index = poi.id.charCodeAt(poi.id.length - 1) % photoOptions.length;
      setSelectedPhoto(photoOptions[index] || photoOptions[0]);
    }
  }, [poi, mood, initialPhoto]);

  // AI copywriting generator simulation (adds polished trendy vocabulary)
  const enhanceWithAI = () => {
    setIsAIEnhancing(true);
    setTimeout(() => {
      setContent(prev => {
        return `✨ AI 灵感润色版 ✨\n${prev}\n\n「Wanderer 碎碎念：那些斑驳的光影、浓郁的咖啡香气，都是城市赠予今天不期而遇的浪漫。希望你也能在这条路线上，找到懂你的那份情绪。」`;
      });
      setIsAIEnhancing(false);
    }, 900);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      {/* Header */}
      <div className="p-4 bg-white border-b border-gray-100 flex items-center justify-center z-10 sticky top-0 shadow-xs relative">
        <button
          onClick={onBack}
          className="absolute left-4 p-1 rounded-lg hover:bg-slate-100 text-gray-500 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-display font-bold text-sm text-gray-800">一键发布图文</span>
      </div>

      {/* Main Draft Area */}
      <div className="flex-1 overflow-y-auto p-4 pb-24 space-y-4">
        {/* Dynamic Context Toast */}
        <div className="bg-brand-50/50 p-3 rounded-2xl border border-brand-100/50 flex items-start space-x-2 text-xs">
          <Sparkles className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
          <div className="text-brand-800 font-medium">
            已为你自动关联今日漫游路线：<br />
            <span className="font-bold">{route.routeName}</span>
            {poi && (
              <span> · 打卡点 <strong className="text-brand-600">[{poi.name}]</strong></span>
            )}
          </div>
        </div>

        {/* Text Area */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs space-y-3">
          <div className="flex justify-between items-center pb-2 border-b border-gray-50">
            <span className="text-[10px] font-bold text-gray-400 uppercase">图文文案编辑</span>
            <button
              id="btn-ai-enhance"
              disabled={isAIEnhancing}
              onClick={enhanceWithAI}
              className="text-[10px] bg-brand-50 hover:bg-brand-100 text-brand-600 font-bold px-2.5 py-1 rounded-lg transition-colors flex items-center space-x-1 border border-brand-100/30 cursor-pointer"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>{isAIEnhancing ? "AI 正在思考..." : "AI 智能润色"}</span>
            </button>
          </div>
          
          <textarea
            id="textarea-moment-content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-32 text-xs leading-relaxed text-gray-700 bg-transparent resize-none border-0 focus:outline-none focus:ring-0"
            placeholder="写下今日城市探索的心情与细节..."
          />

          <div className="flex flex-wrap gap-1.5 pt-1">
            <span className="text-[10px] bg-brand-50 text-brand-600 font-bold px-2 py-0.5 rounded-md">
              #{mood}
            </span>
            {poi && (
              <span className="text-[10px] bg-slate-100 text-gray-600 px-2 py-0.5 rounded-md font-medium">
                #{poi.name}
              </span>
            )}
            <span className="text-[10px] bg-slate-100 text-gray-600 px-2 py-0.5 rounded-md font-medium">
              #UrbanWanderer
            </span>
          </div>
        </div>

        {/* Photo Selection Gallery */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-xs space-y-3">
          <div className="flex items-center space-x-1 text-[10px] font-bold text-gray-400 uppercase">
            <Image className="w-3.5 h-3.5 text-brand-500" />
            <span>选择打卡美照</span>
          </div>

          {/* Big Preview */}
          <div className="w-full h-44 rounded-xl overflow-hidden relative bg-slate-100">
            <img
              src={selectedPhoto}
              alt="selected photospot"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {poi && (
              <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg text-white text-[9px] font-semibold">
                📷 推荐最佳拍照角度：{poi.photoAngle}
              </div>
            )}
          </div>

          {/* Quick options */}
          <div className="grid grid-cols-5 gap-2 pt-1">
            {photoOptions.map((photo, i) => {
              const isSelected = selectedPhoto === photo;
              return (
                <button
                  key={i}
                  onClick={() => setSelectedPhoto(photo)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 relative transition-all cursor-pointer ${
                    isSelected ? "border-brand-500 scale-105" : "border-transparent opacity-70"
                  }`}
                >
                  <img
                    src={photo}
                    alt={`photospot preset ${i}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {isSelected && (
                    <div className="absolute inset-0 bg-brand-500/10 flex items-center justify-center">
                      <div className="bg-brand-500 text-white rounded-full p-0.5">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 z-20 bg-white/95 backdrop-blur-md border-t border-gray-100 p-4 shadow-[0_-8px_24px_rgba(15,23,42,0.06)]">
        <button
          id="btn-confirm-publish"
          onClick={() => onPublish(content, selectedPhoto)}
          className="w-full bg-brand-500 hover:bg-brand-600 active:scale-[0.98] text-white font-extrabold py-3 rounded-2xl text-sm shadow-lg shadow-brand-500/15 transition-all cursor-pointer"
        >
          发布 Moment
        </button>
      </div>
    </div>
  );
}
