import { Component, type ErrorInfo, type ReactNode } from "react";
import i18n from "@/i18n";

type Props = { children: ReactNode; /** Change de valeur = on retente l'affichage (ex. l'URL). */ resetKey?: string };
type State = { failed: boolean };

const RELOAD_FLAG = "yn-reloaded-after-deploy";

/** Après un déploiement, une page ouverte peut demander un fichier de code qui n'existe plus. */
export function isMissingChunkError(error: unknown) {
  const message = error instanceof Error ? `${error.name} ${error.message}` : String(error);
  return /dynamically imported module|ChunkLoadError|Importing a module script failed|error loading dynamically/i.test(message);
}

/** Affiche un message clair au lieu d'une page blanche quand un composant plante. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Erreur d'affichage :", error, info.componentStack);
    if (!isMissingChunkError(error)) return;
    // Un seul rechargement automatique, pour ne pas boucler si le réseau est coupé.
    try {
      if (sessionStorage.getItem(RELOAD_FLAG)) return;
      sessionStorage.setItem(RELOAD_FLAG, "1");
      window.location.reload();
    } catch {
      /* stockage indisponible : le message reste affiché */
    }
  }

  componentDidUpdate(previous: Props) {
    if (this.state.failed && previous.resetKey !== this.props.resetKey) this.setState({ failed: false });
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-6 pt-32 text-center">
        <h1 className="font-display text-ink">{i18n.t("errorPage.title")}</h1>
        <p className="mt-4 text-ink/70">{i18n.t("errorPage.text")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full bg-[#ffb800] px-6 py-2.5 font-semibold text-[#0f2847] hover:bg-[#e6a600]"
          >
            {i18n.t("errorPage.reload")}
          </button>
          <a href="/" className="rounded-full border border-ink/20 px-6 py-2.5 font-semibold text-ink hover:bg-ink/10">
            {i18n.t("errorPage.home")}
          </a>
        </div>
      </div>
    );
  }
}
