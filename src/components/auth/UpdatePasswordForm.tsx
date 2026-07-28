"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function UpdatePasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [hasSession, setHasSession] = useState<boolean | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setHasSession(!!data.user));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres");
      return;
    }
    if (password !== confirm) {
      setError("Las contraseñas no coinciden");
      return;
    }
    setLoading(true);
    try {
      const supabase = createClient();
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) {
        setError("No se ha podido actualizar la contraseña. Vuelve a solicitar el enlace.");
        return;
      }
      router.push("/perfil");
      router.refresh();
    } catch {
      setError("Error de conexión. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  if (hasSession === null) {
    return <p className="text-muted text-center text-sm py-4">Comprobando enlace...</p>;
  }

  if (!hasSession) {
    return (
      <div className="text-center space-y-4">
        <p className="text-muted text-sm">
          El enlace no es válido o ha caducado. Vuelve a solicitar la recuperación.
        </p>
        <Link href="/recuperar" className="btn-primary inline-flex">Solicitar nuevo enlace</Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-500 dark:text-red-400 text-sm rounded-xl px-4 py-3">
          {error}
        </div>
      )}

      <div>
        <label className="text-secondary text-xs font-semibold uppercase tracking-wider block mb-1.5">Nueva contraseña</label>
        <input type="password" placeholder="Mínimo 8 caracteres" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} className="input" />
      </div>

      <div>
        <label className="text-secondary text-xs font-semibold uppercase tracking-wider block mb-1.5">Repite la contraseña</label>
        <input type="password" placeholder="Repite la contraseña" value={confirm} onChange={(e) => setConfirm(e.target.value)} required minLength={8} className="input" />
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed">
        {loading ? "Guardando..." : "Guardar contraseña"}
      </button>
    </form>
  );
}
