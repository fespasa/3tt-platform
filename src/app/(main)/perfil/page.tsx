import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { BookOpen, Pencil, Users, Mic, Calendar } from "lucide-react";

export const metadata: Metadata = { title: "Mi espacio" };

const ROLE_LABELS: Record<string, string> = {
  player: "Jugador/a",
  coach: "Entrenador/a",
  professional: "Profesional",
};

export default async function PerfilPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?redirectTo=/perfil");

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const { data: enrollments } = await supabase
    .from("course_enrollments")
    .select("*")
    .eq("user_id", user.id)
    .order("enrolled_at", { ascending: false });

  const courseIds = (enrollments ?? []).map((e) => e.course_id);
  const { data: courses } = courseIds.length
    ? await supabase.from("courses").select("id, title, slug, thumbnail_url").in("id", courseIds)
    : { data: [] };
  const courseMap = new Map((courses ?? []).map((c) => [c.id, c]));

  const name =
    profile?.full_name ||
    (user.user_metadata?.full_name as string | undefined) ||
    user.email?.split("@")[0] ||
    "Miembro";
  const initial = name.charAt(0).toUpperCase();
  const roleLabel = profile?.role ? ROLE_LABELS[profile.role] ?? profile.role : null;

  const quickLinks = [
    { href: "/academia", label: "Academia", icon: BookOpen },
    { href: "/comunidad", label: "Comunidad", icon: Users },
    { href: "/podcast", label: "Podcast", icon: Mic },
    { href: "/eventos", label: "Eventos", icon: Calendar },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="card p-6 md:p-8 flex flex-col sm:flex-row items-center gap-6 mb-10">
        <div className="w-20 h-20 rounded-full bg-teal/15 border border-teal/20 flex items-center justify-center flex-shrink-0 overflow-hidden">
          {profile?.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.avatar_url} alt={name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-3xl font-black text-teal">{initial}</span>
          )}
        </div>
        <div className="flex-1 text-center sm:text-left min-w-0">
          <h1 className="text-2xl md:text-3xl font-black text-foreground tracking-tight">{name}</h1>
          <p className="text-muted text-sm mt-1 truncate">{user.email}</p>
          <div className="flex flex-wrap items-center gap-2 mt-3 justify-center sm:justify-start">
            {roleLabel && <span className="badge badge-teal">{roleLabel}</span>}
            {profile?.membership && <span className="badge badge-navy capitalize">{profile.membership}</span>}
            {profile?.is_collaborator && <span className="badge badge-teal">Colaborador</span>}
          </div>
        </div>
        <Link href="/perfil/editar" className="btn-secondary flex items-center gap-2 text-sm flex-shrink-0">
          <Pencil size={16} /> Editar perfil
        </Link>
      </div>

      {/* Mis cursos */}
      <section className="mb-12">
        <h2 className="text-lg font-black text-foreground uppercase tracking-wide mb-5 flex items-center gap-2">
          <BookOpen size={18} className="text-teal" /> Mis cursos
        </h2>
        {!enrollments || enrollments.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-muted text-sm">Todavía no te has inscrito en ningún curso.</p>
            <Link href="/academia" className="btn-primary inline-flex mt-4 text-sm">Explorar la Academia</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {enrollments.map((e) => {
              const course = courseMap.get(e.course_id);
              const pct = e.progress_pct ?? 0;
              return (
                <Link
                  key={e.id}
                  href={course ? `/academia/${course.slug}/aprender` : "/academia"}
                  className="card p-5 flex items-center gap-4 hover:border-teal/40 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-foreground text-sm line-clamp-1">{course?.title ?? "Curso"}</h3>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex-1 h-2 rounded-full bg-[var(--border)] overflow-hidden">
                        <div className="h-full bg-teal rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs text-muted flex-shrink-0">{pct}%</span>
                    </div>
                  </div>
                  {e.completed_at && <span className="badge badge-teal flex-shrink-0">Completado</span>}
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Accesos rápidos */}
      <section>
        <h2 className="text-lg font-black text-foreground uppercase tracking-wide mb-5">Explora</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="card p-5 flex flex-col items-center gap-2 text-center hover:border-teal/40 transition-colors"
            >
              <Icon size={22} className="text-teal" />
              <span className="text-sm font-semibold text-foreground">{label}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
