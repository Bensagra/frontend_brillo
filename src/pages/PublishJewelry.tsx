import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/ui/Icon";
import { LeadsAPI } from "../api/services";
import { ApiError } from "../api/client";
import type { LeadCatalogSize, LeadInput } from "../types";

const CATALOG_OPTIONS: { value: LeadCatalogSize; label: string }[] = [
  { value: "pocos", label: "Menos de 20 piezas" },
  { value: "medio", label: "Entre 20 y 100" },
  { value: "muchos", label: "Más de 100" },
  { value: "no_se", label: "Todavía no sé" },
];

const BENEFITS = [
  {
    icon: "storefront",
    title: "Tu local en el mapa",
    text: "Aparecé cuando alguien busca joyerías cerca de tu zona.",
  },
  {
    icon: "chat",
    title: "Consultas por WhatsApp",
    text: "Recibí mensajes directos de clientes interesados, sin intermediarios.",
  },
  {
    icon: "auto_awesome",
    title: "Catálogo digital",
    text: "Subí tus piezas con fotos premium y mantenelas siempre actualizadas.",
  },
];

const initialForm: LeadInput = {
  ownerName: "",
  email: "",
  whatsapp: "",
  jewelryName: "",
  city: "",
  catalogSize: "no_se",
  message: "",
  source: "landing-cta",
};

export default function PublishJewelry() {
  const [form, setForm] = useState<LeadInput>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = <K extends keyof LeadInput>(key: K, value: LeadInput[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await LeadsAPI.create(form);
      setSuccess(true);
    } catch (e) {
      if (e instanceof ApiError && e.status === 400) {
        setError("Revisá los datos: hay algún campo incompleto.");
      } else {
        setError(
          e instanceof Error
            ? e.message
            : "No pudimos enviar tu solicitud. Probá de nuevo."
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (success) return <SuccessScreen form={form} />;

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-12">
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-sm text-text-gray hover:text-carbon mb-6"
      >
        <Icon name="arrow_back" className="text-[18px]" /> Volver
      </Link>

      <div className="grid md:grid-cols-[1.1fr_1fr] gap-8 md:gap-12">
        {/* Pitch */}
        <section className="md:sticky md:top-24 md:self-start">
          <span className="text-gold text-xs uppercase tracking-[0.3em] mb-3 block">
            Sumate a Brilla
          </span>
          <h1 className="font-display text-3xl md:text-5xl text-carbon leading-tight mb-4">
            Hacé que tu joyería brille en todo tu barrio.
          </h1>
          <p className="text-text-gray text-base md:text-lg leading-relaxed mb-8 max-w-lg">
            Mostrá tus piezas, conseguí nuevos clientes y centralizá las consultas
            en un solo lugar. Te contactamos en menos de 24hs para activar tu local.
          </p>

          <ul className="space-y-4">
            {BENEFITS.map((b) => (
              <li key={b.title} className="flex gap-3">
                <span className="w-10 h-10 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0">
                  <Icon name={b.icon} />
                </span>
                <div>
                  <p className="font-semibold text-carbon">{b.title}</p>
                  <p className="text-sm text-text-gray">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3 mt-10 p-4 rounded-2xl bg-cream border border-light-gray">
            <div className="flex -space-x-2">
              <img
                src="https://i.pravatar.cc/64?img=47"
                alt=""
                className="w-9 h-9 rounded-full border-2 border-cream"
              />
              <img
                src="https://i.pravatar.cc/64?img=12"
                alt=""
                className="w-9 h-9 rounded-full border-2 border-cream"
              />
              <img
                src="https://i.pravatar.cc/64?img=15"
                alt=""
                className="w-9 h-9 rounded-full border-2 border-cream"
              />
            </div>
            <p className="text-xs text-text-gray leading-tight">
              <span className="font-semibold text-carbon">+30 joyerías</span> ya
              están sumándose a Brilla.
            </p>
          </div>
        </section>

        {/* Form */}
        <form
          onSubmit={submit}
          className="bg-white border border-light-gray rounded-3xl p-6 md:p-8 shadow-soft space-y-5"
          noValidate
        >
          <div>
            <h2 className="font-display text-xl text-carbon">
              Contanos sobre vos
            </h2>
            <p className="text-xs text-text-gray">
              Tarda menos de 1 minuto. Te respondemos por WhatsApp.
            </p>
          </div>

          <Field
            label="Tu nombre"
            placeholder="Ej: María González"
            value={form.ownerName}
            onChange={(v) => set("ownerName", v)}
            required
          />

          <Field
            label="Nombre de la joyería"
            placeholder="Ej: Aurum Boutique"
            value={form.jewelryName}
            onChange={(v) => set("jewelryName", v)}
            required
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <Field
              label="Email"
              type="email"
              placeholder="vos@email.com"
              value={form.email}
              onChange={(v) => set("email", v)}
              required
            />
            <Field
              label="WhatsApp"
              type="tel"
              placeholder="+54 9 11 1234 5678"
              value={form.whatsapp}
              onChange={(v) => set("whatsapp", v)}
              required
            />
          </div>

          <Field
            label="Ciudad / Zona"
            placeholder="Ej: Palermo, CABA"
            value={form.city}
            onChange={(v) => set("city", v)}
            required
          />

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-text-gray mb-2">
              Tamaño aproximado del catálogo
            </label>
            <div className="grid grid-cols-2 gap-2">
              {CATALOG_OPTIONS.map((opt) => {
                const active = form.catalogSize === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => set("catalogSize", opt.value)}
                    className={`px-3 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                      active
                        ? "bg-carbon text-cream border-carbon"
                        : "bg-cream text-text-gray border-light-gray hover:border-carbon/40"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-text-gray mb-1.5">
              ¿Algo que quieras contarnos? (opcional)
            </label>
            <textarea
              rows={3}
              placeholder="Ej: especialidades, qué esperás de la plataforma…"
              value={form.message ?? ""}
              onChange={(e) => set("message", e.target.value)}
              className="w-full bg-cream border border-light-gray rounded-xl px-4 py-3 text-sm text-carbon focus:outline-none focus:border-carbon transition-colors"
            />
          </div>

          {error && (
            <p className="text-closed-red text-sm bg-closed-red/5 border border-closed-red/20 rounded-xl px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 bg-carbon text-cream px-6 py-3.5 rounded-full font-semibold hover:bg-carbon/90 transition-colors disabled:opacity-60"
          >
            {submitting ? (
              <>
                <span className="w-4 h-4 rounded-full border-2 border-cream/40 border-t-cream animate-spin" />
                Enviando…
              </>
            ) : (
              <>
                <Icon name="send" className="text-[18px]" />
                Quiero sumar mi joyería
              </>
            )}
          </button>

          <p className="text-[11px] text-text-gray text-center leading-relaxed">
            Al enviar aceptás que te contactemos por email o WhatsApp para activar
            tu local. No compartimos tus datos con terceros.
          </p>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-text-gray mb-1.5">
        {label}
        {required && <span className="text-gold ml-1">*</span>}
      </label>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-cream border border-light-gray rounded-xl px-4 py-3 text-sm text-carbon focus:outline-none focus:border-carbon transition-colors placeholder:text-text-gray/50"
      />
    </div>
  );
}

function SuccessScreen({ form }: { form: LeadInput }) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 md:py-24 text-center">
      <div className="w-20 h-20 rounded-full bg-open-green/15 text-open-green flex items-center justify-center mx-auto mb-6">
        <Icon name="check_circle" filled className="text-[40px]" />
      </div>
      <h1 className="font-display text-3xl md:text-4xl text-carbon mb-3">
        ¡Gracias, {form.ownerName.split(" ")[0]}!
      </h1>
      <p className="text-text-gray text-base md:text-lg max-w-md mx-auto mb-8">
        Recibimos tu solicitud para sumar{" "}
        <span className="font-semibold text-carbon">{form.jewelryName}</span> a
        Brilla. Te contactamos por WhatsApp en menos de 24hs.
      </p>

      <div className="bg-white border border-light-gray rounded-2xl p-5 max-w-md mx-auto text-left shadow-soft mb-8">
        <p className="text-xs uppercase tracking-widest text-gold font-semibold mb-2">
          Próximos pasos
        </p>
        <ul className="space-y-2 text-sm text-text-gray">
          <li className="flex gap-2">
            <Icon name="check" className="text-open-green text-[18px] shrink-0 mt-0.5" />
            Revisamos tu solicitud y preparamos tu perfil.
          </li>
          <li className="flex gap-2">
            <Icon name="check" className="text-open-green text-[18px] shrink-0 mt-0.5" />
            Te llamamos para cargar tus primeras piezas.
          </li>
          <li className="flex gap-2">
            <Icon name="check" className="text-open-green text-[18px] shrink-0 mt-0.5" />
            ¡Tu local empieza a recibir consultas!
          </li>
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 bg-carbon text-cream px-6 py-3 rounded-full font-semibold hover:bg-carbon/90 transition-colors"
        >
          <Icon name="home" className="text-[18px]" /> Volver al inicio
        </Link>
        <a
          href="https://wa.me/5491145678901?text=Hola%21%20Acabo%20de%20sumar%20mi%20joyer%C3%ADa%20a%20Brilla."
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-open-green text-white px-6 py-3 rounded-full font-semibold hover:bg-open-green/90 transition-colors"
        >
          <Icon name="chat" className="text-[18px]" /> Hablar ahora
        </a>
      </div>
    </div>
  );
}
