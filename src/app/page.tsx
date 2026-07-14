import Link from "next/link";

const tools = [
  {
    name: "图片压缩",
    href: "/tools/image-compressor",
    desc: "JPG / PNG / WebP 本地压缩，体积直降 70%+，文件不上传。",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col px-6 py-16">
      <header className="mb-12">
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-md bg-emerald-500/15 px-2 py-1 text-xs font-medium text-emerald-400">
            隐私优先
          </span>
          <span className="rounded-md bg-zinc-800 px-2 py-1 text-xs text-zinc-300">
            100% 本地处理
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-white">
          PixelSync
        </h1>
        <p className="mt-3 text-lg text-zinc-400">
          图片工具矩阵。所有处理在浏览器本地完成，文件
          <span className="text-emerald-400"> 永不上传服务器</span>。
        </p>
      </header>

      <section className="grid gap-4">
        {tools.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 transition hover:border-emerald-500/50 hover:bg-zinc-900"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white group-hover:text-emerald-400">
                {t.name}
              </h2>
              <span className="text-zinc-500 transition group-hover:translate-x-1 group-hover:text-emerald-400">
                →
              </span>
            </div>
            <p className="mt-2 text-sm text-zinc-400">{t.desc}</p>
          </Link>
        ))}
      </section>

      <footer className="mt-auto pt-16 text-xs text-zinc-600">
        © {new Date().getFullYear()} PixelSync · 本地优先的图片工具
      </footer>
    </main>
  );
}
