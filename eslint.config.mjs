import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

// Next.js 16 a eliminat `next lint`; lintarea rulează acum direct cu ESLint (flat config).
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Probleme preexistente (lint-ul nu era configurat înainte de Next 16): ghilimele
    // neescapate în textele paginilor și tipare din componentele shadcn/ui generate.
    // Rămân avertismente ca să nu modificăm paginile existente în PR-ul de upgrade;
    // se pot repara separat.
    rules: {
      "react/no-unescaped-entities": "warn",
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/purity": "warn",
    },
  },
  {
    files: ["tailwind.config.js"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
])
