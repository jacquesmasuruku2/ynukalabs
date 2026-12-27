import { useCallback, useRef } from "react";

export type FormGuardData = { fax: string; elapsedMs: number };

/**
 * Données anti-robot jointes aux formulaires publics, contrôlées par le serveur
 * (admin-panel/src/lib/anti-spam.ts). `field` est un champ piège à placer dans le formulaire :
 * invisible et ignoré par les lecteurs d'écran, seuls les robots le remplissent.
 */
export function useFormGuard() {
  const startedAt = useRef(Date.now());
  const input = useRef<HTMLInputElement>(null);

  const guard = useCallback(
    (): FormGuardData => ({ fax: input.current?.value ?? "", elapsedMs: Date.now() - startedAt.current }),
    [],
  );

  const field = (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Fax
        <input ref={input} type="text" name="fax" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );

  return { field, guard };
}
