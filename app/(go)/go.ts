import { APP_STORE_ID, type Lang } from "../i18n";

/* Shared bits of the social bio-link page (/tt). TikTok and Instagram open bio
   links in their own webview, where apps.apple.com links often go nowhere and
   Safari's smart banner never shows, so the page is one big tap-to-open button. */

export type Platform = "ios" | "android" | "desktop";

export function detect(ua: string) {
  const platform: Platform = /iPhone|iPad|iPod/i.test(ua) ? "ios" : /Android/i.test(ua) ? "android" : "desktop";
  const inApp = /musical_ly|Bytedance|TikTok|trill_/i.test(ua)
    ? "tiktok"
    : /Instagram|FBAN|FBAV|FB_IAB/i.test(ua)
      ? "instagram"
      : null;
  return { platform, inApp };
}

/* Apple counts installs per campaign token (App Store Connect → Analytics →
   Acquisition → Campaigns). It needs the provider token (pt) from the campaign
   link generator; without it Apple ignores ct. */
export const APPLE_PROVIDER_TOKEN = "";

/** Campaign source from ?s=, e.g. /tt?s=ciftsorulari. Letters, digits, _ and - only. */
export function cleanSource(raw: string | string[] | undefined) {
  const value = (Array.isArray(raw) ? raw[0] : raw) ?? "";
  return value.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 30) || "bio";
}

/** Game server that keeps the Android waitlist (POST /api/waitlist). */
export const WAITLIST_URL =
  process.env.NEXT_PUBLIC_WAITLIST_URL || "https://knowusbetterapp-backend.onrender.com/api/waitlist";

export function appStoreLink(source: string) {
  const params = new URLSearchParams({ ct: `tt_${source}`.slice(0, 40), mt: "8" });
  if (APPLE_PROVIDER_TOKEN) params.set("pt", APPLE_PROVIDER_TOKEN);
  return `https://apps.apple.com/app/id${APP_STORE_ID}?${params}`;
}

type Words = {
  /** One-line label for the big App Store button. */
  button: string;
  openHint: string;
  /** Overlay shown when the in-app browser swallowed the App Store tap. */
  guide: { title: string; step1: string; step2: string; close: string };
  /** Android visitors: the app is iPhone-only for now, so they can leave an email. */
  android: {
    title: string;
    sub: string;
    placeholder: string;
    button: string;
    /** Under the field. {privacy} becomes a link to the privacy policy. */
    consent: string;
    privacy: string;
    done: string;
    doneSub: string;
    invalid: string;
    failed: string;
  };
  desktop: string;
};

export const WORDS: Record<Lang, Words> = {
  en: {
    button: "Download on the App Store",
    guide: { title: "App Store didn’t open?", step1: "Tap ••• at the top right", step2: "Choose “Open in browser”", close: "Got it" },
    openHint: "Nothing happened? Tap ••• at the top right, then “Open in browser”.",
    android: {
      title: "Coming soon to Android",
      sub: "Leave your email and we'll tell you the day it's on Google Play.",
      placeholder: "Your email",
      button: "Notify me",
      consent: "One email when it's out, nothing else. {privacy}",
      privacy: "Privacy",
      done: "You're on the list!",
      doneSub: "We'll email you once, the day it's on Google Play.",
      invalid: "That email doesn't look right.",
      failed: "Couldn't save that. Please try again.",
    },
    desktop: "Point your iPhone camera at the code",
  },
  tr: {
    button: "App Store'dan indir",
    guide: { title: "App Store açılmadı mı?", step1: "Sağ üstteki ••• simgesine dokun", step2: "“Tarayıcıda aç”ı seç", close: "Tamam" },
    openHint: "Açılmadı mı? Sağ üstteki ••• simgesine dokunup “Tarayıcıda aç”ı seç.",
    android: {
      title: "Android'e çok yakında geliyor",
      sub: "E-postanı bırak, Google Play'e geldiği gün sana haber verelim.",
      placeholder: "E-posta adresin",
      button: "Haber ver",
      consent: "Sadece çıktığında tek bir e-posta, başka hiçbir şey. {privacy}",
      privacy: "Gizlilik",
      done: "Listedesin!",
      doneSub: "Google Play'e geldiği gün sana bir kez e-posta atacağız.",
      invalid: "Bu e-posta adresi doğru görünmüyor.",
      failed: "Kaydedemedik. Lütfen tekrar dene.",
    },
    desktop: "iPhone kameranı koda tut",
  },
  es: {
    button: "Descargar en App Store",
    guide: { title: "¿No se abrió App Store?", step1: "Toca ••• arriba a la derecha", step2: "Elige “Abrir en el navegador”", close: "Entendido" },
    openHint: "¿No pasó nada? Toca ••• arriba a la derecha y luego “Abrir en el navegador”.",
    android: {
      title: "Muy pronto en Android",
      sub: "Déjanos tu email y te avisamos el día que llegue a Google Play.",
      placeholder: "Tu email",
      button: "Avísame",
      consent: "Un solo email cuando salga, nada más. {privacy}",
      privacy: "Privacidad",
      done: "¡Ya estás en la lista!",
      doneSub: "Te escribiremos una vez, el día que llegue a Google Play.",
      invalid: "Ese email no parece correcto.",
      failed: "No se pudo guardar. Inténtalo de nuevo.",
    },
    desktop: "Apunta la cámara de tu iPhone al código",
  },
  pt: {
    button: "Baixar na App Store",
    guide: { title: "A App Store não abriu?", step1: "Toque em ••• no canto superior direito", step2: "Escolha “Abrir no navegador”", close: "Entendi" },
    openHint: "Não abriu? Toque em ••• no canto superior direito e depois em “Abrir no navegador”.",
    android: {
      title: "Em breve no Android",
      sub: "Deixe seu e-mail e avisamos no dia em que chegar ao Google Play.",
      placeholder: "Seu e-mail",
      button: "Me avise",
      consent: "Um único e-mail quando sair, nada mais. {privacy}",
      privacy: "Privacidade",
      done: "Você está na lista!",
      doneSub: "Vamos te mandar um e-mail, uma vez, no dia em que chegar ao Google Play.",
      invalid: "Esse e-mail não parece certo.",
      failed: "Não foi possível salvar. Tente de novo.",
    },
    desktop: "Aponte a câmera do seu iPhone para o código",
  },
  de: {
    button: "Im App Store laden",
    guide: { title: "App Store hat sich nicht geöffnet?", step1: "Tippe oben rechts auf •••", step2: "Wähle „Im Browser öffnen“", close: "Alles klar" },
    openHint: "Nichts passiert? Tippe oben rechts auf ••• und dann auf „Im Browser öffnen“.",
    android: {
      title: "Bald auch für Android",
      sub: "Hinterlass deine E-Mail und wir sagen dir Bescheid, sobald die App bei Google Play ist.",
      placeholder: "Deine E-Mail",
      button: "Benachrichtigen",
      consent: "Eine einzige E-Mail zum Start, sonst nichts. {privacy}",
      privacy: "Datenschutz",
      done: "Du bist auf der Liste!",
      doneSub: "Wir schreiben dir einmal, sobald die App bei Google Play ist.",
      invalid: "Diese E-Mail-Adresse sieht nicht richtig aus.",
      failed: "Speichern hat nicht geklappt. Bitte versuch es noch einmal.",
    },
    desktop: "Halte deine iPhone-Kamera auf den Code",
  },
  it: {
    button: "Scarica dall'App Store",
    guide: { title: "L'App Store non si è aperto?", step1: "Tocca ••• in alto a destra", step2: "Scegli “Apri nel browser”", close: "Ok" },
    openHint: "Non succede niente? Tocca ••• in alto a destra, poi “Apri nel browser”.",
    android: {
      title: "Presto su Android",
      sub: "Lascia la tua email e ti avvisiamo il giorno in cui arriva su Google Play.",
      placeholder: "La tua email",
      button: "Avvisami",
      consent: "Una sola email all'uscita, nient'altro. {privacy}",
      privacy: "Privacy",
      done: "Sei nella lista!",
      doneSub: "Ti scriveremo una volta, il giorno in cui arriva su Google Play.",
      invalid: "Questa email non sembra corretta.",
      failed: "Non è stato possibile salvarla. Riprova.",
    },
    desktop: "Inquadra il codice con la fotocamera dell'iPhone",
  },
  pl: {
    button: "Pobierz z App Store",
    guide: { title: "App Store się nie otworzył?", step1: "Dotknij ••• w prawym górnym rogu", step2: "Wybierz „Otwórz w przeglądarce”", close: "OK" },
    openHint: "Nic się nie stało? Dotknij ••• w prawym górnym rogu, a potem „Otwórz w przeglądarce”.",
    android: {
      title: "Wkrótce na Androida",
      sub: "Zostaw e-mail, a damy znać w dniu premiery w Google Play.",
      placeholder: "Twój e-mail",
      button: "Powiadom mnie",
      consent: "Jeden e-mail w dniu premiery, nic więcej. {privacy}",
      privacy: "Prywatność",
      done: "Jesteś na liście!",
      doneSub: "Napiszemy raz, w dniu premiery w Google Play.",
      invalid: "Ten adres e-mail wygląda na błędny.",
      failed: "Nie udało się zapisać. Spróbuj ponownie.",
    },
    desktop: "Skieruj aparat iPhone'a na kod",
  },
  fr: {
    button: "Télécharger sur l'App Store",
    guide: { title: "L'App Store ne s'est pas ouvert ?", step1: "Touche ••• en haut à droite", step2: "Choisis « Ouvrir dans le navigateur »", close: "C'est noté" },
    openHint: "Rien ne s'est passé ? Touche ••• en haut à droite, puis « Ouvrir dans le navigateur ».",
    android: {
      title: "Bientôt sur Android",
      sub: "Laisse ton e-mail et on te prévient le jour où l'app arrive sur Google Play.",
      placeholder: "Ton e-mail",
      button: "Me prévenir",
      consent: "Un seul e-mail à la sortie, rien d'autre. {privacy}",
      privacy: "Confidentialité",
      done: "Tu es sur la liste !",
      doneSub: "On t'écrira une fois, le jour où l'app arrive sur Google Play.",
      invalid: "Cet e-mail ne semble pas correct.",
      failed: "Impossible d'enregistrer. Réessaie.",
    },
    desktop: "Vise le code avec l'appareil photo de ton iPhone",
  },
  ja: {
    button: "App Storeでダウンロード",
    guide: { title: "App Storeが開きませんか？", step1: "右上の ••• をタップ", step2: "「ブラウザで開く」を選ぶ", close: "OK" },
    openHint: "開かない場合は、右上の ••• から「ブラウザで開く」を選んでください。",
    android: {
      title: "Android版はもうすぐ",
      sub: "メールアドレスを登録すると、Google Playで公開された日にお知らせします。",
      placeholder: "メールアドレス",
      button: "通知を受け取る",
      consent: "公開時に一度だけメールします。それ以外には使いません。{privacy}",
      privacy: "プライバシー",
      done: "登録しました！",
      doneSub: "Google Playで公開された日に一度だけメールでお知らせします。",
      invalid: "メールアドレスが正しくないようです。",
      failed: "保存できませんでした。もう一度お試しください。",
    },
    desktop: "iPhoneのカメラでコードを読み取ってください",
  },
  nl: {
    button: "Download in de App Store",
    guide: { title: "Ging de App Store niet open?", step1: "Tik rechtsboven op •••", step2: "Kies ‘Openen in browser’", close: "Oké" },
    openHint: "Gebeurt er niets? Tik rechtsboven op ••• en dan op ‘Openen in browser’.",
    android: {
      title: "Binnenkort op Android",
      sub: "Laat je e-mail achter en we laten het je weten zodra de app in Google Play staat.",
      placeholder: "Je e-mail",
      button: "Laat het me weten",
      consent: "Eén e-mail bij de lancering, verder niets. {privacy}",
      privacy: "Privacy",
      done: "Je staat op de lijst!",
      doneSub: "We mailen je één keer, zodra de app in Google Play staat.",
      invalid: "Dit e-mailadres lijkt niet te kloppen.",
      failed: "Opslaan lukte niet. Probeer het opnieuw.",
    },
    desktop: "Richt de camera van je iPhone op de code",
  },
};
