import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardSidebar from "../components/dashboard/DashboardSidebar";
import Icon from "../components/ui/Icon";
import LoadingState from "../components/ui/LoadingState";
import ErrorState from "../components/ui/ErrorState";
import { JewelriesAPI, ProductsAPI, UploadAPI } from "../api/services";
import { useAsync } from "../hooks/useAsync";
import { categories } from "../data/categories";
import type { CategoryId, Jewelry, Product } from "../types";
import { formatPrice } from "../utils/format";

// MVP: el "dueño" mockeado controla la primera joyería del seed.
const OWNER_ID = "aurum-boutique";

const TABS = [
  { id: "overview", label: "Resumen", icon: "dashboard" },
  { id: "products", label: "Productos", icon: "inventory_2" },
  { id: "profile", label: "Mi local", icon: "storefront" },
  { id: "inquiries", label: "Consultas", icon: "forum" },
];

export default function Dashboard() {
  const [active, setActive] = useState("overview");

  const jewelryQuery = useAsync(
    useCallback(() => JewelriesAPI.get(OWNER_ID), []),
    []
  );

  if (jewelryQuery.loading) {
    return <LoadingState message="Cargando dashboard…" />;
  }
  if (jewelryQuery.error || !jewelryQuery.data) {
    return (
      <ErrorState
        message={
          jewelryQuery.error?.message ??
          "No pudimos cargar tu joyería. Asegurate de que la API esté corriendo."
        }
        onRetry={jewelryQuery.refetch}
      />
    );
  }

  const jewelry = jewelryQuery.data;
  const products = jewelry.products ?? [];

  return (
    <div className="md:flex bg-cream min-h-screen">
      <DashboardSidebar active={active} onChange={setActive} />

      <div className="flex-1 min-w-0">
        {/* Mobile top */}
        <header className="md:hidden bg-carbon text-cream px-4 pt-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <Link to="/" className="font-display text-2xl font-bold">
              Brilla
            </Link>
            <span className="text-[10px] uppercase tracking-widest text-gold border border-gold rounded-full px-2 py-0.5">
              Dashboard
            </span>
          </div>
          <h1 className="font-display text-2xl">Hola, {jewelry.name}</h1>
          <p className="text-cream/70 text-sm">Gestioná tu local y productos</p>
        </header>

        {/* Mobile tabs */}
        <div className="md:hidden overflow-x-auto no-scrollbar border-b border-light-gray bg-white sticky top-0 z-30">
          <div className="flex">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActive(t.id)}
                className={`flex-1 min-w-[100px] px-4 py-3 text-xs font-semibold whitespace-nowrap flex items-center justify-center gap-1 border-b-2 ${
                  active === t.id
                    ? "text-carbon border-carbon"
                    : "text-text-gray border-transparent"
                }`}
              >
                <Icon name={t.icon} className="text-[18px]" />
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 md:p-10 max-w-5xl">
          {active === "overview" && (
            <Overview
              jewelry={jewelry}
              products={products}
              onGoToProducts={() => setActive("products")}
            />
          )}

          {active === "products" && (
            <ProductsTab
              ownerId={jewelry.id}
              products={products}
              onChanged={jewelryQuery.refetch}
            />
          )}

          {active === "profile" && (
            <ProfileTab jewelry={jewelry} onSaved={jewelryQuery.refetch} />
          )}

          {active === "inquiries" && <InquiriesTab />}
        </div>
      </div>
    </div>
  );
}

function Overview({
  jewelry,
  products,
  onGoToProducts,
}: {
  jewelry: Jewelry;
  products: Product[];
  onGoToProducts: () => void;
}) {
  const featuredCount = products.filter((p) => p.isFeatured).length;
  const availableCount = products.filter(
    (p) => p.availability === "disponible"
  ).length;
  const inquiries = 27;

  return (
    <div className="space-y-6">
      <div className="hidden md:block">
        <h1 className="font-display text-3xl text-carbon">Hola, {jewelry.name}</h1>
        <p className="text-text-gray">Gestioná tu local y productos.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon="inventory_2" label="Productos" value={products.length} />
        <StatCard icon="star" label="Destacados" value={featuredCount} />
        <StatCard icon="check_circle" label="Disponibles" value={availableCount} />
        <StatCard icon="forum" label="Consultas" value={inquiries} />
      </div>

      <div className="bg-white border border-light-gray rounded-2xl p-6 shadow-soft">
        <h2 className="font-display text-xl text-carbon mb-2">Tu local</h2>
        <p className="text-text-gray text-sm leading-relaxed">
          {jewelry.description}
        </p>
        <button
          type="button"
          onClick={onGoToProducts}
          className="mt-5 inline-flex items-center gap-2 bg-carbon text-cream px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-carbon/90 transition-colors"
        >
          <Icon name="add" className="text-[18px]" />
          Agregar producto
        </button>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: number;
}) {
  return (
    <div className="bg-white border border-light-gray rounded-2xl p-4 shadow-soft">
      <div className="w-10 h-10 rounded-full bg-cream flex items-center justify-center mb-3">
        <Icon name={icon} className="text-gold" />
      </div>
      <p className="text-2xl font-display text-carbon">{value}</p>
      <p className="text-xs text-text-gray">{label}</p>
    </div>
  );
}

function ProductsTab({
  ownerId,
  products,
  onChanged,
}: {
  ownerId: string;
  products: Product[];
  onChanged: () => void;
}) {
  const [showForm, setShowForm] = useState(false);

  return (
    <section>
      <div className="flex items-center justify-between mb-6 gap-3">
        <div>
          <h1 className="font-display text-2xl md:text-3xl text-carbon">
            Mis productos
          </h1>
          <p className="text-text-gray text-sm">
            {products.length} productos publicados
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-2 bg-carbon text-cream px-4 py-2 rounded-full text-sm font-semibold hover:bg-carbon/90 transition-colors"
        >
          <Icon name={showForm ? "close" : "add"} className="text-[18px]" />
          <span className="hidden sm:inline">
            {showForm ? "Cancelar" : "Agregar producto"}
          </span>
        </button>
      </div>

      {showForm && (
        <NewProductForm
          ownerId={ownerId}
          onCreated={() => {
            setShowForm(false);
            onChanged();
          }}
        />
      )}

      {products.length === 0 ? (
        <div className="bg-white border border-light-gray rounded-2xl p-10 text-center text-text-gray">
          Todavía no publicaste productos.
        </div>
      ) : (
        <div className="space-y-3 mt-4">
          {products.map((p) => (
            <DashboardProductRow
              key={p.id}
              product={p}
              onChanged={onChanged}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function DashboardProductRow({
  product,
  onChanged,
}: {
  product: Product;
  onChanged: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const statusColor: Record<Product["availability"], string> = {
    disponible: "bg-open-green/10 text-open-green",
    pausado: "bg-gold/15 text-gold",
    vendido: "bg-closed-red/10 text-closed-red",
  };

  const togglePause = async () => {
    setBusy(true);
    try {
      await ProductsAPI.update(product.id, {
        availability:
          product.availability === "pausado" ? "disponible" : "pausado",
      });
      onChanged();
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!confirm(`¿Eliminar "${product.name}"?`)) return;
    setBusy(true);
    try {
      await ProductsAPI.remove(product.id);
      onChanged();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bg-white border border-light-gray rounded-2xl p-3 md:p-4 shadow-soft flex flex-col sm:flex-row gap-4">
      <img
        src={product.image}
        alt={product.name}
        className="w-full sm:w-24 h-24 rounded-xl object-cover bg-light-gray"
      />
      <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-carbon truncate">{product.name}</h3>
            <span
              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${statusColor[product.availability]}`}
            >
              {product.availability}
            </span>
          </div>
          <p className="text-xs text-text-gray">{product.material}</p>
          <p className="font-semibold text-carbon text-sm mt-1">
            {formatPrice(product.price ?? undefined)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={togglePause}
            disabled={busy}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border border-light-gray text-carbon hover:border-carbon transition-colors disabled:opacity-50"
          >
            <Icon
              name={product.availability === "pausado" ? "play_arrow" : "pause"}
              className="text-[16px]"
            />
            {product.availability === "pausado" ? "Reanudar" : "Pausar"}
          </button>
          <button
            type="button"
            onClick={remove}
            disabled={busy}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border border-light-gray text-closed-red hover:border-closed-red transition-colors disabled:opacity-50"
          >
            <Icon name="delete" className="text-[16px]" /> Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}

function NewProductForm({
  ownerId,
  onCreated,
}: {
  ownerId: string;
  onCreated: () => void;
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [material, setMaterial] = useState("");
  const [price, setPrice] = useState<string>("");
  const [category, setCategory] = useState<CategoryId>("anillos");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setUploading(true);
    setError(null);
    try {
      const { url } = await UploadAPI.image(file, `products/${ownerId}`);
      setImageUrl(url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error subiendo imagen");
    } finally {
      setUploading(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl) {
      setError("Subí una imagen primero");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await ProductsAPI.create({
        jewelryId: ownerId,
        name,
        description,
        material,
        price: price ? Number(price) : null,
        category,
        image: imageUrl,
        gallery: [imageUrl],
        isFeatured: false,
        availability: "disponible",
      });
      onCreated();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error creando producto");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white border border-light-gray rounded-2xl p-5 shadow-soft space-y-4 mb-6"
    >
      <div className="grid sm:grid-cols-[160px_1fr] gap-4">
        <label className="block cursor-pointer">
          <div className="aspect-square rounded-xl border-2 border-dashed border-light-gray bg-cream flex items-center justify-center text-center overflow-hidden hover:border-carbon transition-colors">
            {imageUrl ? (
              <img src={imageUrl} alt="" className="w-full h-full object-cover" />
            ) : uploading ? (
              <div className="text-text-gray text-xs">Subiendo…</div>
            ) : (
              <div className="text-text-gray text-xs flex flex-col items-center gap-1">
                <Icon name="add_photo_alternate" className="text-[28px]" />
                Subir imagen
              </div>
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
        </label>

        <div className="grid gap-3">
          <Field label="Nombre" value={name} onChange={setName} required />
          <Field label="Material" value={material} onChange={setMaterial} />
          <div className="grid grid-cols-2 gap-3">
            <Field
              label="Precio"
              type="number"
              value={price}
              onChange={setPrice}
            />
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-text-gray mb-1.5">
                Categoría
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryId)}
                className="w-full bg-cream border border-light-gray rounded-xl px-3 py-2.5 text-sm text-carbon focus:outline-none focus:border-carbon"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-text-gray mb-1.5">
          Descripción
        </label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full bg-cream border border-light-gray rounded-xl px-4 py-3 text-sm text-carbon focus:outline-none focus:border-carbon"
        />
      </div>

      {error && <p className="text-closed-red text-sm">{error}</p>}

      <button
        type="submit"
        disabled={submitting || uploading}
        className="inline-flex items-center gap-2 bg-carbon text-cream px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-carbon/90 transition-colors disabled:opacity-50"
      >
        <Icon name="save" className="text-[18px]" />
        {submitting ? "Guardando…" : "Publicar producto"}
      </button>
    </form>
  );
}

function ProfileTab({
  jewelry,
  onSaved,
}: {
  jewelry: Jewelry;
  onSaved: () => void;
}) {
  const [profile, setProfile] = useState({
    name: jewelry.name,
    address: jewelry.address,
    shortAddress: jewelry.shortAddress,
    hours: jewelry.hours,
    phone: jewelry.phone,
    whatsapp: jewelry.whatsapp,
    instagram: jewelry.instagram,
    description: jewelry.description,
    specialties: jewelry.specialties.join(", "),
    image: jewelry.image,
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!saved) return;
    const t = setTimeout(() => setSaved(false), 2500);
    return () => clearTimeout(t);
  }, [saved]);

  const set = <K extends keyof typeof profile>(key: K, value: string) =>
    setProfile({ ...profile, [key]: value });

  const handleFile = async (file: File) => {
    setUploading(true);
    setError(null);
    try {
      const { url } = await UploadAPI.image(file, `jewelries/${jewelry.id}`);
      setProfile((p) => ({ ...p, image: url }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error subiendo imagen");
    } finally {
      setUploading(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await JewelriesAPI.update(jewelry.id, {
        name: profile.name,
        address: profile.address,
        shortAddress: profile.shortAddress,
        hours: profile.hours,
        phone: profile.phone,
        whatsapp: profile.whatsapp,
        instagram: profile.instagram,
        description: profile.description,
        image: profile.image,
        specialties: profile.specialties
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      setSaved(true);
      onSaved();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error guardando");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="max-w-3xl">
      <h1 className="font-display text-2xl md:text-3xl text-carbon mb-1">
        Datos del local
      </h1>
      <p className="text-text-gray text-sm mb-6">
        Esta información se muestra públicamente en tu perfil de Brilla.
      </p>

      <form
        onSubmit={submit}
        className="bg-white border border-light-gray rounded-2xl p-6 shadow-soft space-y-5"
      >
        <div className="flex items-start gap-4">
          <label className="block cursor-pointer shrink-0">
            <div className="w-24 h-24 rounded-2xl overflow-hidden bg-cream border border-light-gray hover:border-carbon transition-colors">
              {profile.image ? (
                <img
                  src={profile.image}
                  alt=""
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-text-gray text-xs">
                  Imagen
                </div>
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
              }}
            />
            <p className="text-[11px] text-text-gray mt-1.5 text-center">
              {uploading ? "Subiendo…" : "Cambiar foto"}
            </p>
          </label>
          <div className="flex-1">
            <Field label="Nombre" value={profile.name} onChange={(v) => set("name", v)} />
          </div>
        </div>

        <Field
          label="Dirección"
          value={profile.address}
          onChange={(v) => set("address", v)}
        />
        <Field
          label="Dirección corta"
          value={profile.shortAddress}
          onChange={(v) => set("shortAddress", v)}
        />
        <Field
          label="Horarios"
          value={profile.hours}
          onChange={(v) => set("hours", v)}
        />
        <div className="grid sm:grid-cols-2 gap-5">
          <Field
            label="WhatsApp"
            value={profile.whatsapp}
            onChange={(v) => set("whatsapp", v)}
          />
          <Field
            label="Instagram"
            value={profile.instagram}
            onChange={(v) => set("instagram", v)}
          />
        </div>
        <Field
          label="Especialidades (separadas por coma)"
          value={profile.specialties}
          onChange={(v) => set("specialties", v)}
        />
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-text-gray mb-1.5">
            Descripción
          </label>
          <textarea
            rows={4}
            value={profile.description}
            onChange={(e) => set("description", e.target.value)}
            className="w-full bg-cream border border-light-gray rounded-xl px-4 py-3 text-sm text-carbon focus:outline-none focus:border-carbon transition-colors"
          />
        </div>

        {error && <p className="text-closed-red text-sm">{error}</p>}
        {saved && <p className="text-open-green text-sm">✓ Cambios guardados</p>}

        <button
          type="submit"
          disabled={saving || uploading}
          className="inline-flex items-center gap-2 bg-carbon text-cream px-6 py-3 rounded-full font-semibold hover:bg-carbon/90 transition-colors disabled:opacity-50"
        >
          <Icon name="save" className="text-[18px]" />
          {saving ? "Guardando…" : "Guardar cambios"}
        </button>
      </form>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-text-gray mb-1.5">
        {label}
      </label>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-cream border border-light-gray rounded-xl px-4 py-3 text-sm text-carbon focus:outline-none focus:border-carbon transition-colors"
      />
    </div>
  );
}

function InquiriesTab() {
  return (
    <section>
      <h1 className="font-display text-2xl md:text-3xl text-carbon mb-1">
        Consultas recibidas
      </h1>
      <p className="text-text-gray text-sm mb-6">
        27 consultas este mes desde Brilla (datos mock).
      </p>
      <div className="bg-white border border-light-gray rounded-2xl p-6 shadow-soft space-y-4">
        {[
          { name: "Carla Núñez", text: "Hola, ¿tienen alianzas de oro 4mm?", time: "Hace 1 h" },
          { name: "Federico Ramos", text: "¿Hacen reparación de cadenas?", time: "Hace 4 h" },
          { name: "Inés López", text: "Quería consultar precio del solitario.", time: "Ayer" },
        ].map((i) => (
          <div
            key={i.name}
            className="flex items-start gap-3 pb-4 border-b border-light-gray last:border-0 last:pb-0"
          >
            <div className="w-10 h-10 rounded-full bg-cream border border-light-gray flex items-center justify-center text-carbon font-semibold">
              {i.name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-carbon">{i.name}</p>
                <span className="text-xs text-text-gray">{i.time}</span>
              </div>
              <p className="text-sm text-text-gray">{i.text}</p>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-open-green text-white hover:bg-open-green/90 transition-colors"
            >
              <Icon name="chat" className="text-[16px]" />
              Responder
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
