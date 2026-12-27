import { useState } from "react";
import { activate, i18n } from "../../i18n";
import { Trans, useLingui } from "@lingui/react/macro";

function LangSelector() {
  const [locale, setLocale] = useState(i18n.locale);

  const handleLanguageChange = async (event) => {
    const newLocale = event.target.value;

    await activate(newLocale);
    setLocale(newLocale);
  };

  return (
    <label>
      <span className="sr-only"><Trans>Choisir la langue</Trans></span>

      <select
        value={locale}
        onChange={handleLanguageChange}
        aria-label="Choisir la langue"
      >
        <option value="fr">Français</option>
        <option value="en">English</option>
      </select>
    </label>
  );
}

export default LangSelector;