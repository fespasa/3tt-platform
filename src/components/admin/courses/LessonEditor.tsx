"use client";

import { useState, useRef, useCallback } from "react";

interface LessonData {
  id?: string;
  title: string;
  description: string;
  video_url: string;
  video_duration: number;
  is_preview: boolean;
  position: number;
}

interface LessonEditorProps {
  lesson: LessonData;
  index: number;
  onChange: (field: keyof LessonData, value: string | number | boolean) => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  isFirst: boolean;
  isLast: boolean;
}

type UploadStatus = "idle" | "creating" | "uploading" | "processing" | "ready" | "error";

export default function LessonEditor({
  lesson, index, onChange, onDelete, onMoveUp, onMoveDown, isFirst, isLast,
}: LessonEditorProps) {
  const [uploadStatus, setUploadStatus] = useState<UploadStatus>("idle");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [encodeProgress, setEncodeProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const hasVideo = !!lesson.video_url;
  const isBunnyUrl = lesson.video_url?.includes("b-cdn.net") || lesson.video_url?.includes("playlist.m3u8");

  // Get auth token from supabase session
  const getToken = useCallback(async () => {
    const { createBrowserClient } = await import("@supabase/ssr");
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    const { data: { session } } = await supabase.auth.getSession();
    return session?.access_token || "";
  }, []);

  const handleUpload = useCallback(async (file: File) => {
    setErrorMsg("");
    setUploadStatus("creating");

    try {
      const token = await getToken();
      const title = lesson.title || file.name.replace(/\.[^/.]+$/, "");

      // 1. Create video in Bunny via our API
      const createRes = await fetch("/api/admin/video", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title }),
      });

      if (!createRes.ok) {
        const err = await createRes.json();
        throw new Error(err.error || "Error creando vídeo");
      }

      const { videoId, hlsUrl, libraryId, apiKey } = await createRes.json();

      // 2. Upload file directly to Bunny via PUT (simple upload)
      setUploadStatus("uploading");
      setUploadProgress(0);

      const xhr = new XMLHttpRequest();
      const uploadUrl = `https://video.bunnycdn.com/library/${libraryId}/videos/${videoId}`;

      await new Promise<void>((resolve, reject) => {
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) {
            setUploadProgress(Math.round((e.loaded / e.total) * 100));
          }
        };
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) resolve();
          else reject(new Error(`Upload failed: ${xhr.status}`));
        };
        xhr.onerror = () => reject(new Error("Upload network error"));

        xhr.open("PUT", uploadUrl);
        xhr.setRequestHeader("AccessKey", apiKey);
        xhr.send(file);
      });

      // 3. Set the HLS URL immediately
      onChange("video_url", hlsUrl);

      // 4. Poll for processing status
      setUploadStatus("processing");
      setEncodeProgress(0);

      const pollInterval = setInterval(async () => {
        try {
          const statusRes = await fetch(`/api/admin/video?videoId=${videoId}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (!statusRes.ok) return;

          const status = await statusRes.json();
          setEncodeProgress(status.encodeProgress || 0);

          if (status.isReady) {
            clearInterval(pollInterval);
            setUploadStatus("ready");
            // Update duration from Bunny's detected value
            if (status.length && status.length > 0) {
              onChange("video_duration", Math.round(status.length));
            }
          } else if (status.status === 5) {
            clearInterval(pollInterval);
            setUploadStatus("error");
            setErrorMsg("Error procesando el vídeo en Bunny");
          }
        } catch {
          // Continue polling
        }
      }, 5000);

      // Stop polling after 10 min max
      setTimeout(() => clearInterval(pollInterval), 600000);
    } catch (err: any) {
      setUploadStatus("error");
      setErrorMsg(err.message || "Error subiendo vídeo");
    }
  }, [lesson.title, onChange, getToken]);

  const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ["video/mp4", "video/webm", "video/quicktime", "video/x-msvideo"];
    if (!validTypes.includes(file.type)) {
      setErrorMsg("Formato no soportado. Usa MP4, WebM o MOV.");
      return;
    }

    // Warn for very large files
    const sizeMB = file.size / (1024 * 1024);
    if (sizeMB > 5000) {
      setErrorMsg("El archivo es muy grande (>5GB). Reduce la resolución.");
      return;
    }

    handleUpload(file);
  };

  const statusLabel: Record<UploadStatus, string> = {
    idle: "",
    creating: "Preparando...",
    uploading: `Subiendo ${uploadProgress}%`,
    processing: `Procesando ${encodeProgress}%`,
    ready: "Listo",
    error: errorMsg || "Error",
  };

  const statusColor: Record<UploadStatus, string> = {
    idle: "",
    creating: "text-amber-500",
    uploading: "text-blue-500",
    processing: "text-amber-500",
    ready: "text-green-500",
    error: "text-red-500",
  };

  return (
    <div className="p-4 rounded-lg" style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)" }}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold text-muted uppercase">Leccion {index + 1}</span>
        <div className="flex items-center gap-1">
          <button onClick={onMoveUp} disabled={isFirst} className="text-muted hover:text-foreground disabled:opacity-30 text-xs px-1">^</button>
          <button onClick={onMoveDown} disabled={isLast} className="text-muted hover:text-foreground disabled:opacity-30 text-xs px-1">v</button>
          <button onClick={onDelete} className="text-red-400 hover:text-red-600 text-xs ml-2">X</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3">
        <div>
          <label className="text-xs text-muted mb-0.5 block">Titulo</label>
          <input className="input !text-sm" value={lesson.title} onChange={e => onChange("title", e.target.value)} />
        </div>

        {/* Video upload section */}
        <div>
          <label className="text-xs text-muted mb-0.5 block">Video</label>

          {hasVideo && isBunnyUrl ? (
            <div className="flex items-center gap-2 p-2 rounded-md" style={{ background: "var(--bg-primary)", border: "1px solid var(--border)" }}>
              <span className="text-green-500 text-sm">&#9679;</span>
              <span className="text-xs text-secondary font-mono truncate flex-1">{lesson.video_url}</span>
              <button
                onClick={() => { onChange("video_url", ""); onChange("video_duration", 0); }}
                className="text-xs text-red-400 hover:text-red-600"
              >
                Quitar
              </button>
            </div>
          ) : hasVideo ? (
            <div className="flex items-center gap-2">
              <input className="input !text-sm font-mono flex-1" value={lesson.video_url} onChange={e => onChange("video_url", e.target.value)} placeholder="URL externa del video" />
              <button
                onClick={() => { onChange("video_url", ""); onChange("video_duration", 0); }}
                className="text-xs text-red-400 hover:text-red-600 whitespace-nowrap"
              >
                Quitar
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="video/mp4,video/webm,video/quicktime"
                onChange={onFileSelect}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadStatus !== "idle" && uploadStatus !== "error" && uploadStatus !== "ready"}
                className="btn-secondary !text-xs !px-3 !py-1.5 flex items-center gap-1.5"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                Subir video
              </button>
              <span className="text-xs text-muted">o</span>
              <input
                className="input !text-sm font-mono flex-1"
                placeholder="Pegar URL externa"
                onBlur={e => { if (e.target.value) onChange("video_url", e.target.value); }}
                onKeyDown={e => { if (e.key === "Enter") { onChange("video_url", (e.target as HTMLInputElement).value); } }}
              />
            </div>
          )}

          {/* Upload progress */}
          {uploadStatus !== "idle" && uploadStatus !== "ready" && (
            <div className="mt-2">
              <div className="flex items-center gap-2">
                {(uploadStatus === "uploading" || uploadStatus === "processing") && (
                  <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "var(--border)" }}>
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${uploadStatus === "uploading" ? uploadProgress : encodeProgress}%`,
                        background: uploadStatus === "uploading" ? "#3b82f6" : "#f59e0b",
                      }}
                    />
                  </div>
                )}
                <span className={`text-xs font-medium ${statusColor[uploadStatus]}`}>
                  {statusLabel[uploadStatus]}
                </span>
              </div>
            </div>
          )}

          {uploadStatus === "ready" && (
            <p className="text-xs text-green-500 mt-1">Video subido y procesado correctamente</p>
          )}

          {uploadStatus === "error" && (
            <p className="text-xs text-red-400 mt-1">{errorMsg}</p>
          )}
        </div>
      </div>

      <div className="mt-2">
        <label className="text-xs text-muted mb-0.5 block">Descripcion</label>
        <textarea className="input !text-sm" rows={2} value={lesson.description} onChange={e => onChange("description", e.target.value)} />
      </div>

      <div className="flex items-center gap-4 mt-2">
        <div>
          <label className="text-xs text-muted mb-0.5 block">Duracion (seg)</label>
          <input className="input !text-sm !w-24" type="number" value={lesson.video_duration}
            onChange={e => onChange("video_duration", parseInt(e.target.value) || 0)} />
        </div>
        <label className="flex items-center gap-2 cursor-pointer mt-4">
          <input type="checkbox" checked={lesson.is_preview} onChange={e => onChange("is_preview", e.target.checked)} className="accent-teal" />
          <span className="text-xs text-secondary">Preview gratuita</span>
        </label>
      </div>
    </div>
  );
}
