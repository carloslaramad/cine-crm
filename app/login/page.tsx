import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex h-screen flex-col bg-white">
      <div className="flex items-center gap-[9px] p-[22px_28px]">
        <div className="flex h-7 w-7 flex-none items-center justify-center gap-[3px] rounded-lg bg-ink">
          <span className="h-1 w-1 rounded-full bg-white" />
          <span className="h-1 w-1 rounded-full bg-white" />
          <span className="h-1 w-1 rounded-full bg-white" />
        </div>
        <span className="text-base font-bold tracking-tight">Marquesina</span>
      </div>
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-[360px]">
          <h1 className="m-0 mb-[6px] text-center text-[27px] font-semibold tracking-tight">Inicia sesión</h1>
          <p className="m-0 mb-[30px] text-center text-sm text-neutral-500">Gestiona tus campañas de cine</p>
          <label className="mb-[6px] block text-[13px] font-medium text-neutral-700">Correo electrónico</label>
          <input defaultValue="ana@marquesina.io" className="mb-4 w-full rounded-[10px] border border-neutral-300 px-[13px] py-3 text-sm outline-none focus:border-ink" />
          <label className="mb-[6px] block text-[13px] font-medium text-neutral-700">Contraseña</label>
          <input type="password" defaultValue="passwords" className="mb-5 w-full rounded-[10px] border border-neutral-300 px-[13px] py-3 text-sm outline-none focus:border-ink" />
          <Link href="/" className="block w-full rounded-[10px] bg-ink py-3 text-center text-[14.5px] font-semibold text-white hover:bg-neutral-800">Continuar</Link>
          <p className="m-0 mt-[26px] text-center text-[13.5px] text-neutral-500">¿No tienes cuenta? <span className="cursor-pointer font-semibold text-ink underline">Regístrate</span></p>
        </div>
      </div>
    </div>
  );
}
