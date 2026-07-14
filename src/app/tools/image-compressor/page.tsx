"use client";

import { useRef, useState, useCallback } from "react";

type Format = "image/jpeg" | "image/png" | "image/webp";

interface Result {
  url: string;
  size: number;
  width: number;
  height: number;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

export default function ImageCompressor() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [format, setFormat] = useState<Format>("image/jpeg");
  const [quality, setQuality] = useState(0.8);
  const [originalSize, setOriginalSize] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFile = useCallback((f: File) => {
    setError("");
    setResult(null);
    if (!f.type.startsWith("image/")) {
      setError("请选择图片文件（JPG / PNG / WebP）。");
      return;
    }
    setFile(f);
    setOriginalSize(f.size);
    const url = URL.createObjectURL(f);
    setPreview(url);
  }, []);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  };

  const compress = useCallback(async () => {
    if (!file || !preview) return;
    setBusy(true);
    setError("");
    try {
      const img = new Image();
      img.src = preview;
      await new Promise((res, rej) => {
        img.onload = res;
        img.onerror = rej;
      });

      const canvas = canvasRef.current ?? document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas 不可用");
      ctx.drawImage(img, 0, 0);

      const blob: Blob = await new Promise((resolve, reject) =>
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("压缩失败"))),
          format,
          format === "image/png" ? undefined : quality
        )
      );

      const url = URL.createObjectURL(blob);
      setResult({
        url,
        size: blob.size,
        width: canvas.width,
        height: canvas.height,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "处理出错");
    } finally {
      setBusy(false);
    }
  }, [file, preview, format, quality]);

  const saved =
    result && originalSize
      ? Math.max(0, ((originalSize - result.size) / originalSize) * 100)
      : 0;

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col px-6 py-12">
      <header className="mb-8">
        <a href="/" className="text-sm text-zinc-500 hover:text-emerald-400">
          ← PixelSync
        </a>
        <h1 className="mt-3 text-3xl font-bold text-white">图片压缩</h1>
        <p className="mt-2 text-zinc-400">
          拖入图片，浏览器本地压缩。文件
          <span className="text-emerald-400"> 永不上传服务器</span>。
        </p>
      </header>

      {/* Dropzone */}
      <label
        onDrop={onDrop}
        onDragOver={(e) => e.preventDefault()}
        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-700 bg-zinc-900/40 px-6 py-12 text-center transition hover:border-emerald-500/60"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
        />
        <span className="text-zinc-300">
          {file ? file.name : "点击或拖拽图片到此处"}
        </span>
        <span className="mt-1 text-xs text-zinc-500">
          支持 JPG / PNG / WebP
        </span>
      </label>

      {error && (
        <p className="mt-4 rounded-md bg-red-500/10 px-3 py-2 text-sm text-red-400">
          {error}
        </p>
      )}

      {preview && (
        <section className="mt-8 space-y-6">
          {/* Controls */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
            <div className="flex flex-wrap gap-2">
              {(["image/jpeg", "image/png", "image/webp"] as Format[]).map(
                (f) => (
                  <button
                    key={f}
                    onClick={() => setFormat(f)}
                    className={`rounded-md px-3 py-1.5 text-sm transition ${
                      format === f
                        ? "bg-emerald-500 text-black"
                        : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                    }`}
                  >
                    {f.replace("image/", "").toUpperCase()}
                  </button>
                )
              )}
            </div>

            {format !== "image/png" && (
              <div className="mt-4">
                <div className="mb-1 flex justify-between text-sm text-zinc-400">
                  <span>质量</span>
                  <span>{Math.round(quality * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0.1}
                  max={1}
                  step={0.05}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>
            )}

            <button
              onClick={compress}
              disabled={busy}
              className="mt-5 w-full rounded-md bg-emerald-500 py-2.5 text-sm font-semibold text-black transition hover:bg-emerald-400 disabled:opacity-50"
            >
              {busy ? "处理中…" : "压缩图片"}
            </button>
          </div>

          {/* Result */}
          {result && (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-xs text-zinc-500">原图</p>
                  <p className="text-lg font-semibold text-zinc-200">
                    {formatBytes(originalSize)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">压缩后</p>
                  <p className="text-lg font-semibold text-emerald-400">
                    {formatBytes(result.size)}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-center text-sm text-emerald-400">
                节省 {saved.toFixed(1)}%
              </p>
              <a
                href={result.url}
                download={`pixel-optimized.${format.replace("image/", "")}`}
                className="mt-4 block rounded-md bg-zinc-800 py-2.5 text-center text-sm font-medium text-white transition hover:bg-zinc-700"
              >
                下载压缩图
              </a>
            </div>
          )}

          {/* Hidden canvas */}
          <canvas ref={canvasRef} className="hidden" />
        </section>
      )}
    </main>
  );
}
