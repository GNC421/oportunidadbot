"use client";

/**
 * Helper de dataLayer para eventos de medición GTM
 * Contenedor GTM: GTM-5XB3777S
 *
 * Eventos implementados:
 * - form_submit_contacto -> generate_lead
 * - cta_click -> click_cta_acceso_anticipado
 * - view_item -> view_item (para /precios y /software-captacion-inmobiliaria)
 * - article_view -> scroll_75 (trigger de visibilidad)
 */

type DLEvent = Record<string, unknown>;

export const pushDataLayer = (event: string, params: DLEvent = {}) => {
  if (typeof window === "undefined") return;
  if (typeof window.dataLayer !== "object") return;
  window.dataLayer.push({ event, ...params });
};

/**
 * Push para envío de formulario de contacto
 * Trigger GTM: Evento personalizado - form_submit_contacto
 * Etiqueta GTM: generate_lead
 */
export const pushFormSubmit = (params: { form_id: string; motivo: string }) => {
  pushDataLayer("form_submit_contacto", params);
};

/**
 * Push para clicks en CTAs de acceso anticipado
 * Trigger GTM: Click - All Elements - CSS Selector
 * Etiqueta GTM: click_cta_acceso_anticipado
 */
export const pushCtaClick = (params: { cta_location: string }) => {
  pushDataLayer("cta_click", params);
};

/**
 * Push para vista de items (precios y software)
 * Trigger GTM: Page View + Event
 * Etiqueta GTM: view_item
 */
export const pushViewItem = (params: { item_name: string; price?: number | string }) => {
  pushDataLayer("view_item", params);
};

/**
 * Push para vista de artículos del blog
 * Trigger GTM: Evento personalizado - article_view
 * Etiqueta GTM: scroll_75 (trigger de visibilidad)
 */
export const pushArticleView = (params: { article_slug: string }) => {
  pushDataLayer("article_view", params);
};

// Declaración del tipo Window para dataLayer
declare global {
  interface Window {
    dataLayer: DLEvent[];
  }
}

export {};