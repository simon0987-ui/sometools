import React, { useEffect, useRef, useState } from "react";
import { Route, RoutePOI } from "../types";
import { ArrowLeft, Camera, Image as ImageIcon, RotateCcw, Sparkles } from "lucide-react";

interface PhotoCaptureProps {
  route: Route;
  poi?: RoutePOI;
  onBack: () => void;
  onCaptured: (imageUrl: string) => void;
}

const fallbackPhotos = [
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=900",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=900",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=900"
];

export default function PhotoCapture({
  route,
  poi,
  onBack,
  onCaptured
}: PhotoCaptureProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const [isFlashing, setIsFlashing] = useState(false);

  const fallbackPhoto = fallbackPhotos[(poi?.id.charCodeAt(poi.id.length - 1) || 0) % fallbackPhotos.length];

  useEffect(() => {
    let mounted = true;

    const openCamera = async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          setCameraError(true);
          return;
        }

        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: "environment" },
            width: { ideal: 1280 },
            height: { ideal: 1920 }
          },
          audio: false
        });

        if (!mounted) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          setCameraReady(true);
        }
      } catch {
        setCameraError(true);
      }
    };

    openCamera();

    return () => {
      mounted = false;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, []);

  const handleCapture = () => {
    setIsFlashing(true);

    window.setTimeout(() => {
      const video = videoRef.current;
      const canCaptureVideo = cameraReady && video && video.videoWidth > 0 && video.videoHeight > 0;

      if (canCaptureVideo && video) {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const context = canvas.getContext("2d");
        context?.drawImage(video, 0, 0, canvas.width, canvas.height);
        onCaptured(canvas.toDataURL("image/jpeg", 0.9));
      } else {
        onCaptured(fallbackPhoto);
      }
    }, 180);
  };

  return (
    <div className="h-full bg-slate-950 text-white relative overflow-hidden flex flex-col">
      <div className="absolute top-0 inset-x-0 z-30 p-4 flex items-center justify-center bg-gradient-to-b from-black/70 to-transparent">
        <button
          onClick={onBack}
          className="absolute left-4 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
          aria-label="返回路线详情"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="text-center">
          <div className="text-sm font-black">拍照记录</div>
          <div className="text-[9px] text-white/70 mt-0.5 truncate max-w-[220px]">
            {poi?.name || route.routeName}
          </div>
        </div>
      </div>

      <div className="flex-1 relative">
        {cameraReady && !cameraError ? (
          <video
            ref={videoRef}
            playsInline
            muted
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <img
            src={fallbackPhoto}
            alt={poi?.name || "拍摄取景画面"}
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        )}

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-6 border border-white/35 rounded-[28px]" />
          <div className="absolute left-1/2 top-1/2 w-16 h-16 -translate-x-1/2 -translate-y-1/2 border border-white/30 rounded-full" />
          <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
        </div>

        {isFlashing && (
          <div className="absolute inset-0 bg-white animate-ping z-20" />
        )}

        <div className="absolute left-4 right-4 bottom-32 z-20 bg-black/35 backdrop-blur-md border border-white/10 rounded-2xl p-3">
          <div className="flex items-start gap-2">
            <div className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-black text-white/95">推荐拍法</p>
              <p className="text-[10px] text-white/75 leading-relaxed mt-0.5 line-clamp-2">
                {poi ? `${poi.photoAngle}。${poi.photoTips}` : "对准你最想记录的街角，保留一点前景和光影，让画面更有路线故事感。"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 z-30 px-6 pt-5 pb-7 bg-gradient-to-t from-black via-black/80 to-transparent">
        <div className="flex items-center justify-between">
          <button
            type="button"
            className="w-12 h-12 rounded-2xl bg-white/10 text-white/80 flex items-center justify-center border border-white/10"
            aria-label="从相册选择"
          >
            <ImageIcon className="w-5 h-5" />
          </button>

          <button
            id="btn-camera-shutter"
            onClick={handleCapture}
            className="w-20 h-20 rounded-full border-[6px] border-white/80 bg-white/20 flex items-center justify-center active:scale-95 transition-transform cursor-pointer shadow-2xl"
            aria-label="拍照"
          >
            <span className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-slate-900">
              <Camera className="w-6 h-6" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setCameraError(true)}
            className="w-12 h-12 rounded-2xl bg-white/10 text-white/80 flex items-center justify-center border border-white/10"
            aria-label="切换取景"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
        <p className="text-center text-[10px] text-white/55 mt-3">
          点击快门记录当前点位，下一步可编辑图文并发布
        </p>
      </div>
    </div>
  );
}
