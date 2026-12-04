import { describe, expect, it } from 'vitest';
import { registry } from '../src/engine/registry';

// les images publiées (public/viz/**) : vite les liste sans les charger
const present = new Set(Object.keys(import.meta.glob('../public/viz/**/*.png')).map((k) => k.replace('../public/', '')));

describe('figures des démarches', () => {
  const imgs = registry.fiches.flatMap((f) => (f.figures ?? []).flatMap((set) => set.steps.flatMap((s) => [s.before, s.after])
    .filter((i) => i !== undefined).map((i) => ({ fiche: f.id, src: i.src }))));
  it('au moins une démarche illustrée', () => expect(imgs.length).toBeGreaterThan(0));
  it.each(imgs)('$fiche → $src existe dans public/', ({ src }) => expect(present.has(src)).toBe(true));
});
