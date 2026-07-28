import type { Metadata } from "next";

export const metadata: Metadata = { title: "Términos y Condiciones" };

export default function TerminosPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-black text-foreground tracking-tight mb-2">Términos y Condiciones</h1>
      <p className="text-muted text-sm mb-8">Última actualización: {new Date().getFullYear()}</p>

      <div className="rounded-xl border border-teal/20 bg-teal/5 px-4 py-3 text-sm text-secondary mb-10">
        Documento orientativo pendiente de revisión legal. Sustituye los campos entre corchetes por los datos reales de la entidad.
      </div>

      <div className="space-y-8 text-secondary text-sm leading-relaxed [&_h2]:text-foreground [&_h2]:font-bold [&_h2]:text-lg [&_h2]:mb-2 [&_a]:text-teal">
        <section>
          <h2>1. Objeto</h2>
          <p>
            Los presentes términos regulan el acceso y uso de la plataforma <strong>3Touch Tribe</strong>, titularidad de
            [Razón social] con NIF [NIF]. El uso de la plataforma implica la aceptación de estos términos.
          </p>
        </section>
        <section>
          <h2>2. Cuentas de usuario</h2>
          <p>
            Para acceder a determinadas funciones debes crear una cuenta y facilitar información veraz. Eres responsable
            de mantener la confidencialidad de tus credenciales y de toda actividad realizada desde tu cuenta.
          </p>
        </section>
        <section>
          <h2>3. Uso de la plataforma</h2>
          <p>
            Te comprometes a hacer un uso lícito de la plataforma y a no publicar contenido ilícito, ofensivo o que
            infrinja derechos de terceros. Nos reservamos el derecho a suspender cuentas que incumplan estas normas.
          </p>
        </section>
        <section>
          <h2>4. Cursos, pagos y suscripciones</h2>
          <p>
            El acceso a determinados cursos y contenidos puede requerir un pago. Los precios y condiciones se muestran
            antes de la compra. Los pagos se procesan a través de proveedores externos. La política de reembolsos se
            regirá por [Política de reembolsos] y por la normativa de consumidores aplicable.
          </p>
        </section>
        <section>
          <h2>5. Propiedad intelectual</h2>
          <p>
            Todos los contenidos de la plataforma (vídeos, textos, marcas y diseño) están protegidos por derechos de
            propiedad intelectual e industrial y no pueden reproducirse sin autorización.
          </p>
        </section>
        <section>
          <h2>6. Responsabilidad</h2>
          <p>
            La plataforma se ofrece &laquo;tal cual&raquo;. En la medida permitida por la ley, no garantizamos la
            disponibilidad ininterrumpida del servicio ni nos responsabilizamos de los daños derivados de un uso
            indebido.
          </p>
        </section>
        <section>
          <h2>7. Modificaciones y ley aplicable</h2>
          <p>
            Podemos modificar estos términos notificándolo con antelación razonable. Estos términos se rigen por la
            legislación española y cualquier controversia se someterá a los juzgados de [Localidad].
          </p>
        </section>
      </div>
    </div>
  );
}
