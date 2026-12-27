import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";

export async function activate(locale) {
  const { messages } = await import(`./locales/${locale}/messages.po`);

  i18n.load(locale, messages);
  i18n.activate(locale);

  document.documentElement.lang = locale;

  document.title =
    locale === "fr"
      ? "Ma Todo List"
      : "My Todo List";
}

export { i18n, I18nProvider };