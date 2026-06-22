import Sidebar from "@/components/Sidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-full items-stretch overflow-hidden">
      <Sidebar />
      <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-white">
        <header className="flex h-[60px] flex-none items-center gap-[14px] border-b border-line px-6">
          <div className="relative w-full max-w-[440px]">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.2-3.2" /></svg>
            </span>
            <input
              placeholder="Buscar empresas, venues, usuarios, campañas…"
              className="w-full rounded-[10px] border border-transparent bg-neutral-100 py-[9px] pl-[37px] pr-3 text-[13.5px] text-neutral-800 outline-none focus:border-ink focus:bg-white"
            />
          </div>
          <div className="ml-auto flex items-center gap-[10px]">
            <button title="Notificaciones" className="flex h-[34px] w-[34px] items-center justify-center rounded-[9px] text-neutral-500 hover:bg-neutral-100">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg>
            </button>
          </div>
        </header>
        <div className="min-h-0 flex-1 overflow-auto">{children}</div>
      </main>
    </div>
  );
}
