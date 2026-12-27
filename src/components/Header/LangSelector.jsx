import { useState } from "react";
import { activate, i18n } from "../../i18n";
import { Trans, useLingui } from "@lingui/react/macro";
import { t } from "@lingui/core/macro";

function LangSelector() {
  const [locale, setLocale] = useState(i18n.locale);

  const handleLanguageChange = async (event) => {
    const newLocale = event.target.value;

    await activate(newLocale);
    setLocale(newLocale);
  };

  return (
    <label>
      <label htmlFor="language-select"><Trans>Choisir la langue</Trans></label>

      <select
        value={locale}
        onChange={handleLanguageChange}
        aria-label={t`Choisir la langue`}
      >
        <option value="fr">Français</option>
        <option value="en">English</option>
      </select>
    </label>
  );
}

export default LangSelector;