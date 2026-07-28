import type { Metadata } from "next";
import Link from "next/link";
import Logo3TT from "@/components/Logo3TT";
import RecoverForm from "@/components/auth/RecoverForm";

export const metadata: Metadata = { title: "Recuperar contraseña" };

export default function RecuperarPage() {
  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal/[0.04] rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal/[0.03] rounded-full blur-[120px]" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="card backdrop-blur-xl rounded-3xl p-8 md:p-10">
          <div className="text-center mb-8">
            <Link href="/" className="inline-block mb-5">
              <Logo3TT size={48} className="mx-auto" />
            </Link>
            <h1 className="font-display text-3xl text-foreground tracking-tight">Recuperar contraseña</h1>
            <p className="text-muted text-sm mt-2">
              Te enviaremos un enlace para crear una contraseña nueva
            </p>
          </div>

          <RecoverForm />

          <p className="text-center text-muted text-sm mt-8">
            <Link href="/login" className="text-teal hover:text-teal-light font-semibold transition-colors">← Volver a acceder</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
