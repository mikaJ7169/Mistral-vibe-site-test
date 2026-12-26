"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { isProductId, products, type ProductId } from "@/lib/products";
import {
  calculateEstimate,
  defaultFleetSelection,
  environments,
  fleetOptions,
  formatPrice,
  productPrices,
  type EnvironmentId,
  type FleetSelection,
  type OptionId,
} from "@/lib/pricing";
import { buildQuoteText, initialQuoteFields, validateQuote, type QuoteErrors, type QuoteFields } from "@/lib/quote";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowIcon } from "@/components/ui/ArrowIcon";

function freshSelection(productId?: string | null): FleetSelection {
  const selection: FleetSelection = {
    ...defaultFleetSelection,
    quantities: { ...defaultFleetSelection.quantities },
    options: [...defaultFleetSelection.options],
  };
  if (productId === "h1" || productId === "r1" || productId === "air") {
    selection.quantities[productId] = Math.max(1, selection.quantities[productId]);
  }
  return selection;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return <p id={id} className="mt-2 text-xs font-medium text-red-800" role="alert">{message}</p>;
}

export function FleetConfigurator() {
  const searchParams = useSearchParams();
  const [selection, setSelection] = useState<FleetSelection>(() => freshSelection(searchParams.get("produit")));
  const [fields, setFields] = useState<QuoteFields>(initialQuoteFields);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [prepared, setPrepared] = useState(false);
  const [exportStatus, setExportStatus] = useState("");
  const errorSummary = useRef<HTMLDivElement>(null);
  const exportPanel = useRef<HTMLDivElement>(null);
  const estimate = useMemo(() => calculateEstimate(selection), [selection]);
  const quoteText = useMemo(() => buildQuoteText(fields, selection), [fields, selection]);
  const errorEntries = Object.entries(errors).filter((entry): entry is [string, string] => Boolean(entry[1]));

  useEffect(() => {
    const onConfigure = (event: Event) => {
      const productId = (event as CustomEvent<ProductId>).detail;
      if (!isProductId(productId)) return;
      setSelection((current) => ({
        ...current,
        quantities: { ...current.quantities, [productId]: Math.max(1, current.quantities[productId]) },
      }));
      setPrepared(false);
      setExportStatus(`${productId.toUpperCase()} ajouté à la flotte. Ajustez les quantités puis préparez le récapitulatif.`);
    };
    window.addEventListener("robostral:configure", onConfigure);
    return () => window.removeEventListener("robostral:configure", onConfigure);
  }, []);

  const updateQuantity = (id: ProductId, delta: number) => {
    setSelection((current) => ({
      ...current,
      quantities: { ...current.quantities, [id]: Math.min(9, Math.max(0, current.quantities[id] + delta)) },
    }));
    setErrors((current) => ({ ...current, fleet: undefined }));
    setPrepared(false);
    setExportStatus("");
  };

  const updateEnvironment = (environment: EnvironmentId) => {
    setSelection((current) => ({ ...current, environment }));
    setPrepared(false);
    setExportStatus("");
  };

  const toggleOption = (option: OptionId) => {
    setSelection((current) => ({
      ...current,
      options: current.options.includes(option) ? current.options.filter((id) => id !== option) : [...current.options, option],
    }));
    setPrepared(false);
    setExportStatus("");
  };

  const updateField = <Key extends keyof QuoteFields>(key: Key, value: QuoteFields[Key]) => {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setPrepared(false);
    setExportStatus("");
  };

  const validateField = (key: keyof QuoteFields) => {
    const message = validateQuote(fields, selection)[key];
    setErrors((current) => ({ ...current, [key]: message }));
  };

  const prepareQuote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateQuote(fields, selection);
    setErrors(nextErrors);
    setExportStatus("");
    if (Object.keys(nextErrors).length > 0) {
      setPrepared(false);
      window.requestAnimationFrame(() => errorSummary.current?.focus());
      return;
    }
    setPrepared(true);
    setExportStatus("Récapitulatif prêt. Aucun message n’a été envoyé.");
    window.requestAnimationFrame(() => exportPanel.current?.focus());
  };

  const reset = () => {
    setSelection(freshSelection());
    setFields(initialQuoteFields);
    setErrors({});
    setPrepared(false);
    setExportStatus("Configuration réinitialisée. Aucun message n’a été envoyé.");
  };

  const copyQuote = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(quoteText);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = quoteText;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand("copy");
        textarea.remove();
        if (!copied) throw new Error("copy unavailable");
      }
      setExportStatus("Récapitulatif copié dans le presse-papiers. Aucun message n’a été envoyé.");
    } catch {
      setExportStatus("La copie automatique est indisponible. Utilisez le téléchargement du récapitulatif.");
    }
  };

  const downloadQuote = () => {
    const blob = new Blob([quoteText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "robostral-recap-fictif.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
    setExportStatus("Téléchargement du récapitulatif fictif déclenché. Aucun message n’a été envoyé.");
  };

  const inputClass = (key: keyof QuoteFields) => `text-field ${errors[key] ? "border-red-800 ring-1 ring-red-800" : ""}`;

  return (
    <section id="flotte" className="bg-paper py-20 text-ink sm:py-28" aria-labelledby="flotte-title">
      <div className="container-shell">
        <SectionHeading
          index="06"
          eyebrow="Configurateur de flotte"
          titleId="flotte-title"
          title="Composez votre scénario opérationnel."
          description="Choisissez les robots, l’environnement et les options. Tous les prix et paramètres sont centralisés, imaginaires et présentés hors taxes."
          action={<span className="border border-ink px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em]">Estimation 100 % fictive</span>}
        />

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <fieldset className="border border-ink/25 p-5 sm:p-7" aria-invalid={Boolean(errors.fleet)} aria-describedby={errors.fleet ? "fleet-error" : undefined}>
              <legend className="px-2 font-mono text-[10px] font-medium uppercase tracking-[0.13em]">01 / Modèles et quantités</legend>
              <div className="space-y-3">
                {products.map((product) => (
                  <div key={product.id} className="grid gap-4 border border-ink/15 p-4 min-[480px]:grid-cols-[1fr_auto] min-[480px]:items-center sm:p-5">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="text-xl font-medium tracking-[-0.03em]">{product.name}</h3>
                        <span className="font-mono text-[9px] uppercase tracking-[0.09em] text-neutral-600">{product.family}</span>
                      </div>
                      <p className="mt-2 text-sm text-neutral-600">{formatPrice(productPrices[product.id])} HT / unité fictive</p>
                    </div>
                    <div className="flex items-center justify-between gap-4 min-[480px]:justify-end">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, -1)}
                        disabled={selection.quantities[product.id] === 0}
                        className="flex h-11 w-11 items-center justify-center border border-ink/30 text-xl hover:bg-ink hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-30"
                        aria-label={`Retirer un ${product.name}`}
                      >−</button>
                      <output className="w-8 text-center font-mono text-lg" aria-label={`Quantité de ${product.name}`} aria-live="polite">{selection.quantities[product.id]}</output>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, 1)}
                        disabled={selection.quantities[product.id] === 9}
                        className="flex h-11 w-11 items-center justify-center border border-ink/30 text-xl hover:bg-ink hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-30"
                        aria-label={`Ajouter un ${product.name}`}
                      >+</button>
                    </div>
                  </div>
                ))}
              </div>
              <FieldError id="fleet-error" message={errors.fleet} />
              <p className="mt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.09em] text-neutral-600">De 0 à 9 unités par modèle / aucune disponibilité réelle vérifiée.</p>
            </fieldset>

            <fieldset className="border border-ink/25 p-5 sm:p-7">
              <legend className="px-2 font-mono text-[10px] font-medium uppercase tracking-[0.13em]">02 / Environnement</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {environments.map((environment) => (
                  <label key={environment.id} className={`flex min-h-20 cursor-pointer items-center justify-between gap-3 border p-4 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink ${selection.environment === environment.id ? "border-ink bg-signal" : "border-ink/20 hover:border-ink/50"}`}>
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="environment"
                        value={environment.id}
                        checked={selection.environment === environment.id}
                        onChange={() => updateEnvironment(environment.id)}
                        className="h-4 w-4 accent-black"
                      />
                      <span className="text-sm font-medium">{environment.label}</span>
                    </span>
                    <span className="font-mono text-[9px]">{environment.fee === 0 ? "Base" : `+ ${formatPrice(environment.fee)}`}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="border border-ink/25 p-5 sm:p-7">
              <legend className="px-2 font-mono text-[10px] font-medium uppercase tracking-[0.13em]">03 / Options du concept</legend>
              <div className="space-y-3">
                {fleetOptions.map((option) => (
                  <label key={option.id} className={`flex cursor-pointer items-start gap-4 border p-4 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink ${selection.options.includes(option.id) ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink/50"}`}>
                    <input
                      type="checkbox"
                      checked={selection.options.includes(option.id)}
                      onChange={() => toggleOption(option.id)}
                      className="mt-1 h-4 w-4 shrink-0 accent-yellow-400"
                    />
                    <span className="flex-1">
                      <span className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                        <span className="text-sm font-medium">{option.label}</span>
                        <span className={`font-mono text-[10px] ${selection.options.includes(option.id) ? "text-signal" : "text-neutral-700"}`}>+ {formatPrice(option.fee)} HT</span>
                      </span>
                      <span className={`mt-2 block text-xs leading-relaxed ${selection.options.includes(option.id) ? "text-neutral-400" : "text-neutral-600"}`}>{option.description}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <form onSubmit={prepareQuote} noValidate className="border border-ink/25 p-5 sm:p-7" aria-labelledby="quote-form-title">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow text-neutral-600">04 / Vos coordonnées</p>
                  <h3 id="quote-form-title" className="mt-2 text-2xl font-medium tracking-[-0.035em]">Préparer la demande de devis</h3>
                </div>
                <button type="button" onClick={reset} className="shrink-0 font-mono text-[9px] uppercase tracking-[0.09em] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink">Réinitialiser</button>
              </div>

              <div className="mb-5 border-l-2 border-ink bg-ink/5 p-4 text-xs leading-relaxed text-neutral-700">
                Aucun backend n’est connecté. La validation ne simule pas un envoi : elle prépare uniquement une copie ou un téléchargement local du récapitulatif.
              </div>

              {errorEntries.length > 0 ? (
                <div ref={errorSummary} id="error-summary" tabIndex={-1} role="alert" className="mb-6 border border-red-800 bg-red-50 p-4 text-red-950 outline-none focus:ring-2 focus:ring-red-800">
                  <p className="text-sm font-medium">Le récapitulatif ne peut pas être préparé :</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
                    {errorEntries.map(([key, message]) => <li key={key}><a href={key === "fleet" ? "#fleet-error" : `#quote-${key}`} className="underline underline-offset-2">{message}</a></li>)}
                  </ul>
                </div>
              ) : null}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="quote-name" className="field-label">Nom complet *</label>
                  <input id="quote-name" name="name" type="text" autoComplete="name" required value={fields.name} onChange={(event) => updateField("name", event.target.value)} onBlur={() => validateField("name")} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "quote-name-error" : undefined} className={inputClass("name")} placeholder="Camille Martin" />
                  <FieldError id="quote-name-error" message={errors.name} />
                </div>
                <div>
                  <label htmlFor="quote-email" className="field-label">E-mail professionnel *</label>
                  <input id="quote-email" name="email" type="email" inputMode="email" autoComplete="email" required value={fields.email} onChange={(event) => updateField("email", event.target.value)} onBlur={() => validateField("email")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "quote-email-error" : undefined} className={inputClass("email")} placeholder="camille@entreprise.fr" />
                  <FieldError id="quote-email-error" message={errors.email} />
                </div>
                <div>
                  <label htmlFor="quote-company" className="field-label">Organisation *</label>
                  <input id="quote-company" name="company" type="text" autoComplete="organization" required value={fields.company} onChange={(event) => updateField("company", event.target.value)} onBlur={() => validateField("company")} aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? "quote-company-error" : undefined} className={inputClass("company")} placeholder="Nom de l’entreprise" />
                  <FieldError id="quote-company-error" message={errors.company} />
                </div>
                <div>
                  <label htmlFor="quote-role" className="field-label">Fonction *</label>
                  <input id="quote-role" name="role" type="text" autoComplete="organization-title" required value={fields.role} onChange={(event) => updateField("role", event.target.value)} onBlur={() => validateField("role")} aria-invalid={Boolean(errors.role)} aria-describedby={errors.role ? "quote-role-error" : undefined} className={inputClass("role")} placeholder="Directrice des opérations" />
                  <FieldError id="quote-role-error" message={errors.role} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="quote-message" className="field-label">Contexte de mission <span className="font-normal normal-case tracking-normal">(facultatif)</span></label>
                  <textarea id="quote-message" name="message" rows={4} value={fields.message} onChange={(event) => updateField("message", event.target.value)} className={inputClass("message")} placeholder="Décrivez les flux, les espaces et le résultat attendu." />
                </div>
              </div>

              <div className="mt-5">
                <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-neutral-700 focus-within:outline focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-ink">
                  <input type="checkbox" checked={fields.consent} onChange={(event) => updateField("consent", event.target.checked)} onBlur={() => validateField("consent")} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "quote-consent-error" : undefined} className="mt-1 h-4 w-4 shrink-0 accent-black" />
                  <span>J’ai relu ce récapitulatif et je comprends que la flotte, les prix et la demande sont fictifs. *</span>
                </label>
                <FieldError id="quote-consent-error" message={errors.consent} />
              </div>

              <button type="submit" className="button-primary mt-6 w-full border-ink bg-ink text-paper hover:bg-signal hover:text-ink sm:w-auto">
                Préparer le récapitulatif<ArrowIcon />
              </button>
              <p className="mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.08em] text-neutral-600">Action locale uniquement / aucun envoi / aucune donnée transmise.</p>
            </form>
          </div>

          <aside className="border border-ink bg-ink text-paper lg:sticky lg:top-24 lg:col-span-5" aria-labelledby="estimate-title">
            <div className="border-b border-paper/20 p-5 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow text-signal">Récapitulatif / temps réel</p>
                <span className="border border-signal px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-signal">Fictif</span>
              </div>
              <h3 id="estimate-title" className="mt-4 text-3xl font-medium tracking-[-0.04em]">Votre flotte imaginaire</h3>
              <p className="mt-3 text-sm text-neutral-400">{estimate.robotCount} robot{estimate.robotCount > 1 ? "s" : ""} / {estimate.environment.label}</p>
            </div>

            <div className="p-5 sm:p-7">
              <dl className="space-y-4 border-b border-paper/20 pb-6 text-sm">
                {products.map((product) => selection.quantities[product.id] > 0 ? (
                  <div key={product.id} className="flex items-center justify-between gap-4">
                    <dt className="text-neutral-300">{product.name} <span className="font-mono text-[10px] text-neutral-400">× {selection.quantities[product.id]}</span></dt>
                    <dd className="font-mono text-xs">{formatPrice(productPrices[product.id] * selection.quantities[product.id])}</dd>
                  </div>
                ) : null)}
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-neutral-300">Préparation environnement</dt>
                  <dd className="font-mono text-xs">{formatPrice(estimate.environmentFee)}</dd>
                </div>
                {estimate.options.map((option) => (
                  <div key={option.id} className="flex items-center justify-between gap-4">
                    <dt className="text-neutral-300">{option.label}</dt>
                    <dd className="font-mono text-xs">{formatPrice(option.fee)}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex items-end justify-between gap-4 py-6">
                <div>
                  <p className="eyebrow text-neutral-400">Total indicatif HT</p>
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.08em] text-neutral-400">Estimation sans valeur contractuelle</p>
                </div>
                <p className="text-right text-3xl font-medium tracking-[-0.05em] text-signal sm:text-4xl" aria-live="polite">{formatPrice(estimate.total)}</p>
              </div>
              {estimate.robotCount === 0 ? <p className="mb-5 border border-signal p-3 text-xs leading-relaxed text-signal">Ajoutez au moins un robot pour préparer une demande.</p> : null}

              {prepared ? (
                <div ref={exportPanel} id="export-panel" tabIndex={-1} className="border border-signal bg-signal p-5 text-ink outline-none focus:ring-2 focus:ring-paper" aria-label="Exporter le récapitulatif">
                  <p className="eyebrow">Récapitulatif prêt / non envoyé</p>
                  <p className="mt-3 text-sm leading-relaxed">Vos champs sont valides. Copiez ou téléchargez le document, puis transmettez-le vous-même par le canal de votre choix.</p>
                  <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <button type="button" onClick={copyQuote} className="button-secondary border-ink">Copier le récapitulatif</button>
                    <button type="button" onClick={downloadQuote} className="button-secondary border-ink">Télécharger .txt</button>
                  </div>
                </div>
              ) : (
                <div className="border border-paper/20 p-4 text-xs leading-relaxed text-neutral-400">
                  Remplissez le formulaire puis sélectionnez « Préparer le récapitulatif » pour débloquer la copie et le téléchargement.
                </div>
              )}
              <div className="mt-4 min-h-10" aria-live="polite" aria-atomic="true">
                {exportStatus ? <p className="text-xs leading-relaxed text-signal">{exportStatus}</p> : null}
              </div>
              <p className="mt-5 border-t border-paper/20 pt-5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.08em] text-neutral-400">Prix imaginaires / HT / hors options non listées. Source de prix unique dans le code. Aucune donnée ne quitte votre navigateur.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
