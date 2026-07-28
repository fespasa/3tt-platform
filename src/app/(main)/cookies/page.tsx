import type { Metadata } from "next";

export const metadata: Metadata = { title: "Política de Cookies" };

export default function CookiesPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-black text-foreground tracking-tight mb-2">Política de Cookies</h1>
      <p className="text-muted text-sm mb-8">Última actualización: {new Date().getFullYear()}</p>

      <div className="rounded-xl border border-teal/20 bg-teal/5 px-4 py-3 text-sm text-secondary mb-10">
        Documento orientativo pendiente de revisión legal. Ajusta el listado de cookies a las que realmente utiliza la plataforma.
      </div>

      <div className="space-y-8 text-secondary text-sm leading-relaxed [&_h2]:text-foreground [&_h2]:font-bold [&_h2]:text-lg [&_h2]:mb-2 [&_a]:text-teal">
        <section>
          <h2>1. ¿Qué son las cookies?</h2>
          <p>
            Las cookies son pequeños archivos que se almacenan en tu dispositivo al navegar. Permiten recordar tu
            sesión y preferencias, así como obtener información estadística sobre el uso de la plataforma.
          </p>
        </section>
        <section>
          <h2>2. Cookies que utilizamos</h2>
          <p>
            <strong>Técnicas (necesarias):</strong> imprescindibles para el funcionamiento del sitio, como el
            mantenimiento de la sesión de usuario y la autenticación.
          </p>
          <p>
            <strong>Preferencias:</strong> recuerdan ajustes como el modo claro/oscuro.
          </p>
          <p>
            <strong>Analíticas:</strong> nos ayudan a entender cómo se usa la plataforma para mejorarla. Solo se
            activan con tu consentimiento.
          </p>
        </section>
        <section>
          <h2>3. Cookies de terceros</h2>
          <p>
            Determinados servicios (pasarela de pago, reproductor de vídeo, analítica) pueden instalar sus propias
            cookies. Consulta las políticas de dichos proveedores para más información.
          </p>
        </section>
        <section>
          <h2>4. Gestión de cookies</h2>
          <p>
            Puedes configurar o rechazar las cookies desde el panel de tu navegador. Ten en cuenta que desactivar las
            cookies técnicas puede afectar al funcionamiento de la plataforma.
          </p>
        </section>
      </div>
    </div>
  );
}
