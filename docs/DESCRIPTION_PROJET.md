# Description du projet

## Objectif

Démontrer la mise en place d'un **composant Modal accessible** en React, réutilisable et piloté par un **contexte global**, avec un thème visuel **sobre et personnalisable**.

## Fonctionnalités

- Ouverture programmatique via un hook `useModalContext()`.
- Confirmation avec exécution différée d'une action.
- Fermeture par Échap, overlay, bouton.
- Focus trap et restitution du focus.
- Scroll lock du body.
- Thème clair/sombre persisté (DaisyUI custom).
- Animations douces (Framer Motion), respect de `prefers-reduced-motion`.

## Public visé

- Développeurs front React cherchant un exemple propre d'implémentation.
- Projets ayant besoin d'un pattern de confirmation modal.