import type { Metadata } from "next";

export const metadata: Metadata = { title: "Política de Privacidad" };

export default function PrivacidadPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-black text-foreground tracking-tight mb-2">Política de Privacidad</h1>
      <p className="text-muted text-sm mb-8">Última actualización: {new Date().getFullYear()}</p>

      <div className="rounded-xl border border-teal/20 bg-teal/5 px-4 py-3 text-sm text-secondary mb-10">
        Documento orientativo pendiente de revisión legal. Sustituye los campos entre corchetes por los datos reales de la entidad.
      </div>

      <div className="space-y-8 text-secondary text-sm leading-relaxed [&_h2]:text-foreground [&_h2]:font-bold [&_h2]:text-lg [&_h2]:mb-2 [&_a]:text-teal">
        <section>
          <h2>1. Responsable del tratamiento</h2>
          <p>
            El responsable del tratamiento de tus datos es <strong>3Touch Tribe</strong> (en adelante, &laquo;la Plataforma&raquo;),
            [Razón social], con NIF [NIF] y domicilio en [Domicilio]. Puedes contactar en{" "}
            <a href="mailto:hola@3touchtribe.com">hola@3touchtribe.com</a>.
          </p>
        </section>
        <section>
          <h2>2. Datos que recopilamos</h2>
          <p>
            Recopilamos los datos que nos facilitas al crear una cuenta (nombre, correo electrónico, rol y preferencias),
            los datos de uso de la plataforma (cursos, progreso, participación en la comunidad) y los datos técnicos
            necesarios para prestar el servicio (dirección IP, tipo de dispositivo).
          </p>
        </section>
        <section>
          <h2>3. Finalidad y base legal</h2>
          <p>
            Tratamos tus datos para gestionar tu cuenta y prestarte el servicio (ejecución del contrato), enviarte
            comunicaciones sobre la plataforma (interés legítimo o consentimiento) y cumplir nuestras obligaciones
            legales. El tratamiento con fines comerciales o de newsletter se basa en tu consentimiento, que puedes
            retirar en cualquier momento.
          </p>
        </section>
        <section>
          <h2>4. Conservación</h2>
          <p>
            Conservamos tus datos mientras mantengas una cuenta activa y, tras su cancelación, durante los plazos
            legalmente exigibles para atender posibles responsabilidades.
          </p>
        </section>
        <section>
          <h2>5. Destinatarios</h2>
          <p>
            Compartimos datos únicamente con proveedores que nos prestan servicios (alojamiento, pasarela de pago,
            correo electrónico y analítica), siempre bajo los correspondientes contratos de encargo de tratamiento.
            Algunos proveedores pueden estar ubicados fuera del EEE, en cuyo caso aplicamos garantías adecuadas.
          </p>
        </section>
        <section>
          <h2>6. Tus derechos</h2>
          <p>
            Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad
            escribiendo a <a href="mailto:hola@3touchtribe.com">hola@3touchtribe.com</a>. También tienes derecho a
            presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).
          </p>
        </section>
      </div>
    </div>
  );
}
