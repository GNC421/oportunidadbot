"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Check, Sparkles, ShieldCheck } from "lucide-react";
import { pushFormSubmit, pushViewItem } from "@/lib/analytics";

interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  phone?: string;
}

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const motivo = String(formData.get("topic") ?? "").trim() || "no_especificado";

    const payload: ContactFormData = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim() || undefined,
      phone: String(formData.get("phone") ?? "").trim() || undefined,
    };

    setSubmitted(true);

    // Push al dataLayer para GTM - generate_lead
    pushFormSubmit({
      form_id: "contacto-form",
      motivo: motivo,
    });

    // Simulated submit - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  const topics = [
    { value: "acceso", label: "Solicitar acceso anticipado", icon: Sparkles },
    { value: "planes", label: "Dudas sobre planes", icon: ShieldCheck },
  ];

  return (
    <>
      {submitted ? (
        <div className="py-8 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-900 mb-4">
            <Check className="h-8 w-8 text-emerald-600" />
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            Mensaje recibido
          </h3>
          <p className="text-muted-foreground mb-6">
            Gracias por tu mensaje. Te responderemos en menos de 24 h laborables.
          </p>
          <div className="flex gap-3 justify-center">
            <Button asChild>
              <Link href="/precios">Ver planes y precios</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/software-captacion-inmobiliaria">Ver cómo funciona</Link>
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} id="contacto-form" className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="text-sm font-medium text-foreground mb-1.5 block">
                Nombre y apellidos <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full rounded-xl border border-border bg-card bg-card/50 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-transparent"
                placeholder="Ej. María López"
                autoComplete="name"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-foreground mb-1.5 block">
                Email <span className="text-red-400">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full rounded-xl border border-border bg-card bg-card/50 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-transparent"
                placeholder="Ej. maría@email.com"
                autoComplete="email"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="company" className="text-sm font-medium text-foreground mb-1.5 block">
                Empresa / Agencia
              </label>
              <input
                type="text"
                id="company"
                name="company"
                className="w-full rounded-xl border border-border bg-card bg-card/50 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-transparent"
                placeholder="Ej. Inmobiliaria Sol"
                autoComplete="organization"
              />
            </div>
            <div>
              <label htmlFor="phone" className="text-sm font-medium text-foreground mb-1.5 block">
                Teléfono
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                className="w-full rounded-xl border border-border bg-card bg-card/50 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-transparent"
                placeholder="+34 600 000 000"
                autoComplete="tel"
              />
            </div>
          </div>

          <div>
            <label htmlFor="topic" className="text-sm font-medium text-foreground mb-1.5 block">
              Motivo del contacto
            </label>
            <select
              id="topic"
              name="topic"
              className="w-full rounded-xl border border-border bg-card bg-card/50 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-transparent"
              defaultValue=""
            >
              <option value="" disabled>Selecciona un motivo</option>
              {topics.map(t => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="message" className="text-sm font-medium text-foreground mb-1.5 block">
              Mensaje <span className="text-red-400">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="w-full rounded-xl border border-border bg-card bg-card/50 px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-transparent resize-y"
              placeholder="Cuéntanos qué necesitas o tu caso específico..."
            ></textarea>
          </div>

          <div className="flex items-start gap-3 pt-2">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="consent"
                name="consent"
                required
                className="mt-0.5 h-4 w-4 rounded border-border focus:ring-2 focus:ring-primary"
              />
            </div>
            <label htmlFor="consent" className="text-xs text-muted-foreground leading-relaxed">
              He leído la{" "}
              <Link
                href="/privacidad"
                className="underline underline-offset-4 hover:text-foreground"
              >
                Política de privacidad
              </Link>
              <span className="mx-1">y</span>
              <span className="underline underline-offset-4 hover:text-foreground">
                Acepto el tratamiento de mis datos personales para responder a tu solicitud
              </span>
              <span className="text-red-400 ml-1">*</span>
            </label>
          </div>

          <Button type="submit" size="lg" className="w-full font-semibold">
            Enviar mensaje
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Te respondemos en menos de 24 h laborables.
          </p>
        </form>
      )}
    </>
  );
}