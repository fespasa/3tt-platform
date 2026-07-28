import type { Metadata } from "next";
import Link from "next/link";
import Logo3TT from "@/components/Logo3TT";
import UpdatePasswordForm from "@/components/auth/UpdatePasswordForm";

export const metadata: Metadata = { title: "Nueva contraseña" };

export default function ActualizarPasswordPage() {
  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal/[0.04] rounded-full blur-[100px]" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="card backdrop-blur-xl rounded-3xl p-8 md:p-10">
          <div className="text-center mb-8">
            <Link href="/" className="inline-block mb-5">
              <Logo3TT size={48} className="mx-auto" />
            </Link>
            <h1 className="font-display text-3xl text-foreground tracking-tight">Nueva contraseña</h1>
            <p className="text-muted text-sm mt-2">Elige tu nueva contraseña para 3Touch Tribe</p>
          </div>

          <UpdatePasswordForm />
        </div>
      </div>
    </div>
  );
}
