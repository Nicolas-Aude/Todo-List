import { Trans } from "@lingui/react/macro";
function PageNotFound() {
  return (
    <div className="error-page">
        <h1>404</h1>
        <h2>
        <Trans>Page introuvable</Trans>
        </h2>
    </div>
  );
}

export default PageNotFound;