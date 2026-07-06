import React, { useEffect, useState } from "react";
import { Route } from "../types";
import { ArrowLeft, CheckCircle2, Compass, Map, Share2, Sparkles } from "lucide-react";

interface RouteRecord {
  poiName: string;
  imageUrl: string;
  content: string;
}

interface RouteRecapProps {
  route: Route;
  records: RouteRecord[];
  onBack: () => void;
  onPublishRecap: () => void;
  onExploreMore: () => void;
}

export default function RouteRecap({
  route,
  records,
  onBack,
  onPublishRecap,
  onExploreMore
}: RouteRecapProps) {
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success">("idle");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [hasPublished, setHasPublished] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const routeSummary = `这次沿着「${route.routeName}」完成了 ${route.pois.length} 个出片点位，从 ${route.pois[0]?.name} 到 ${route.pois[route.pois.length - 1]?.name}，一路收集了光影、街角和适合发布的城市瞬间。`;
  const coverImage = records[0]?.imageUrl || "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=900";

  useEffect(() => {
    if (uploadStatus !== "uploading") return;

    const timer = window.setInterval(() => {
      setUploadProgress((prev) => {
        const next = Math.min(prev + 12, 100);
        if (next >= 100) {
          window.clearInterval(timer);
          window.setTimeout(() => {
            setUploadStatus("success");
            setShowSuccessToast(true);
            if (!hasPublished) {
              onPublishRecap();
              setHasPublished(true);
            }
            window.setTimeout(() => {
              setShowSuccessToast(false);
            }, 2600);
          }, 300);
        }
        return next;
      });
    }, 220);

    return () => window.clearInterval(timer);
  }, [uploadStatus, hasPublished, onPublishRecap]);

  const handleBottomAction = () => {
    if (uploadStatus === "success") {
      onExploreMore();
      return;
    }

    if (uploadStatus === "idle") {
      setUploadProgress(0);
      setUploadStatus("uploading");
    }
  };

  return (
    <div className="h-full bg-slate-50 flex flex-col relative overflow-hidden">
      <div className="bg-white border-b border-gray-100 p-4 flex items-center justify-center shadow-xs shrink-0 relative">
        <button
          onClick={onBack}
          className="absolute left-4 p-1.5 rounded-lg hover:bg-slate-50 text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
          aria-label="返回上一个页面"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-sm font-black text-gray-800">路线复盘</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-28 space-y-4">
        <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm">
          <div className="relative h-44 bg-slate-200">
            <img
              src={coverImage}
              alt={route.routeName}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute left-4 right-4 bottom-4 text-white">
              <div className="inline-flex items-center gap-1 bg-emerald-500/90 px-2 py-0.5 rounded-full text-[9px] font-black mb-2">
                <CheckCircle2 className="w-3 h-3" />
                <span>路线打卡成功</span>
              </div>
              <h2 className="text-base font-black leading-tight">{route.routeName}</h2>
              <p className="text-[10px] text-white/80 mt-1">
                {route.totalDistance} · {route.duration} · {records.length} 张拍照记录
              </p>
            </div>
          </div>

          <div className="p-4 space-y-3">
            <div className="flex items-start gap-2 bg-brand-50/70 border border-brand-100 rounded-2xl p-3">
              <Sparkles className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-black text-brand-800">AI 自动生成路线复盘</p>
                <p className="text-[10px] text-brand-700 leading-relaxed mt-1">
                  {routeSummary}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {route.pois.map((poi, idx) => {
                const record = records.find((item) => item.poiName === poi.name);
                return (
                  <div key={poi.id} className="flex items-start gap-2.5 bg-slate-50 rounded-2xl p-2.5 border border-gray-100">
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-200 shrink-0">
                      {record?.imageUrl ? (
                        <img
                          src={record.imageUrl}
                          alt={poi.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300">
                          <Map className="w-5 h-5" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full bg-brand-500 text-white text-[8px] font-black flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <p className="text-[10px] font-black text-gray-800 truncate">{poi.name}</p>
                      </div>
                      <p className="text-[9px] text-gray-500 leading-relaxed mt-1 line-clamp-2">
                        {record?.content || `已完成这个点位的拍照记录，推荐机位：${poi.bestPhotoSpot}`}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {showSuccessToast && (
        <div className="absolute left-1/2 top-1/2 z-40 w-[78%] -translate-x-1/2 -translate-y-1/2 bg-slate-900 text-white rounded-2xl shadow-2xl px-4 py-3 flex items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-4 h-4" />
          </span>
          <p className="text-[11px] font-bold leading-relaxed">
            路线复盘发布成功，已同步到你的路线记录。
          </p>
        </div>
      )}

      <div className="absolute bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-gray-100 p-4 shadow-[0_-8px_24px_rgba(15,23,42,0.06)]">
        <button
          id="btn-publish-route-recap"
          onClick={handleBottomAction}
          disabled={uploadStatus === "uploading"}
          className="w-full bg-brand-500 hover:bg-brand-600 active:scale-[0.98] text-white font-extrabold py-3 rounded-2xl text-sm shadow-lg shadow-brand-500/15 transition-all cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-80 disabled:cursor-wait"
        >
          {uploadStatus === "success" ? (
            <Compass className="w-4 h-4" />
          ) : uploadStatus === "uploading" ? (
            <Compass className="w-4 h-4 animate-spin" />
          ) : (
            <Share2 className="w-4 h-4" />
          )}
          <span>
            {uploadStatus === "success" ? "探索更多路线" : uploadStatus === "uploading" ? `上传中 ${uploadProgress}%` : "发布路线复盘"}
          </span>
        </button>
      </div>
    </div>
  );
}
