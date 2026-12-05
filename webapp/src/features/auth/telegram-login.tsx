"use client";

import { useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { env } from "@/config/env";

const apiBaseUrl = env.apiBaseUrl;
const telegramBotUsername = env.telegramBotUsername;

type TelegramWidgetUser = {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  auth_date: number;
  hash: string;
};

declare global {
  interface Window {
    onOportunidadBotTelegramLogin?: (telegramUser: TelegramWidgetUser) => Promise<void>;
  }
}

/**
 * Acceso con Telegram: widget oficial + flujo OIDC alternativo.
 * Tras un login correcto el backend fija la cookie de sesión y se recarga la app.
 */
export function TelegramLogin() {
  useEffect(() => {
    if (!telegramBotUsername || typeof window === "undefined") return;
    const widgetId = "ob-telegram-widget";
    const existing = document.getElementById(widgetId);
    if (existing) existing.remove();

    window.onOportunidadBotTelegramLogin = async (telegramUser: TelegramWidgetUser) => {
      try {
        await fetch(`${apiBaseUrl}/api/web/auth/telegram/widget`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(telegramUser),
        });
        window.location.reload();
      } catch {
        /* ignore */
      }
    };

    const script = document.createElement("script");
    script.id = widgetId;
    script.src = "https://telegram.org/js/telegram-widget.js?22";
    script.setAttribute("data-telegram-login", telegramBotUsername);
    script.setAttribute("data-onauth", "onOportunidadBotTelegramLogin(user)");
    script.setAttribute("data-size", "large");
    script.async = true;
    const container = document.getElementById("telegram-widget-container");
    if (container) container.appendChild(script);

    return () => {
      try {
        delete window.onOportunidadBotTelegramLogin;
      } catch {
        /* ignore */
      }
      try {
        if (container) container.innerHTML = "";
      } catch {
        /* ignore */
      }
    };
  }, []);

  async function startTelegramAuthClick() {
    if (!apiBaseUrl) return;
    try {
      const resp = await fetch(`${apiBaseUrl}/api/web/auth/telegram/start`, {
        method: "GET",
        credentials: "include",
        redirect: "manual",
      });
      const loc = resp.headers.get("location") || resp.headers.get("Location");
      if (loc) {
        if (loc.startsWith("tg://")) {
          // Try native app using hidden iframe, then fallback to t.me link or web.telegram.org
          try {
            const iframe = document.createElement("iframe");
            iframe.style.display = "none";
            iframe.src = loc;
            document.body.appendChild(iframe);
            const bot = telegramBotUsername;
            const startMatch = loc.match(/[?&](?:startapp|start)=([^&]+)/);
            const startToken = startMatch ? decodeURIComponent(startMatch[1]) : null;
            setTimeout(() => {
              try {
                if (document.body.contains(iframe)) document.body.removeChild(iframe);
              } catch {
                /* ignore */
              }
              if (bot && startToken) {
                // Open t.me in a new tab and show the token for manual use (phone-number flows need native app)
                window.open(`https://t.me/${bot}?start=${encodeURIComponent(startToken)}`, "_blank");
                try {
                  // show token so user can send /start <token> manually if needed
                  window.alert(`Si inicias sesión por número en este navegador, abre https://t.me/${bot} y envía:\n\n/start ${startToken}`);
                } catch {
                  /* ignore */
                }
              } else {
                window.open("https://web.telegram.org/", "_blank");
              }
            }, 1200);
          } catch {
            // If iframe approach fails, fallback to direct navigation
            window.location.href = loc;
          }
        } else {
          window.location.href = loc;
        }
      } else {
        // fallback: navigate directly
        window.location.href = `${apiBaseUrl}/api/web/auth/telegram/start`;
      }
    } catch {
      window.location.href = `${apiBaseUrl}/api/web/auth/telegram/start`;
    }
  }

  return (
    <div>
      <div id="telegram-widget-container" className="mt-2" />
      <div className="mt-4 text-center text-xs text-[#6c766f]">Si el botón de Telegram no aparece, pulsa «Continuar con Telegram» para intentar el flujo alternativo.</div>
      {apiBaseUrl ? <button type="button" onClick={() => void startTelegramAuthClick()} className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 bg-[#229ed9] px-4 text-sm font-semibold text-white transition hover:bg-[#168ac2]"><MessageCircle size={19} />Continuar con Telegram</button> : <span className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 bg-[#a7b1aa] px-4 text-sm font-semibold text-white"><MessageCircle size={19} />Continuar con Telegram</span>}
    </div>
  );
}
