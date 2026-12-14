# Architecture

## Vue d'ensemble
App
└── ModalContextProvider (contexte + AnimatePresence)
├── Modal (composant contrôlé, portal)
└── children (App)


## Fichiers clés

| Fichier | Rôle |
|---------|------|
| `src/main.jsx` | Point d'entrée, montage du provider |
| `src/App.jsx` | Démo, compteur, toggle thème |
| `src/components/modalContextProvider.jsx` | Source de vérité de l'état de la modal |
| `src/components/modal.jsx` | Composant UI accessible (portal, focus trap) |
| `src/App.css` | Thèmes DaisyUI custom + réglages globaux |

## Flux d'ouverture

1. `triggerModal({ message, onConfirm })` met à jour l'état du provider.
2. Le provider monte `<Modal>` dans un `AnimatePresence` (ce qui permet l'animation de sortie).
3. `Modal` est rendu via `createPortal` sur `document.body`.

## Flux de confirmation

1. Clic sur **Confirmer** → `confirm()` dans le provider.
2. `onConfirm` est exécuté (si fonction).
3. L'état passe à `null` → la modal se ferme avec animation.

## Accessibilité

- `role="dialog"`, `aria-modal="true"`, `aria-labelledby`.
- Focus initial sur le premier élément focusable.
- Focus trap sur Tab/Shift+Tab.
- Fermeture Échap.
- Restitution du focus à l'élément déclencheur.