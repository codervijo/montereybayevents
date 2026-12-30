// src/__tests__/guides.test.js — v9.B landmark guides.
//
// The guide pages, their maps and data/guides.json must agree: every guide
// with stops has a rendered map and an OG card, every numbered stop resolves
// to a point (an OSM element in its geo file, or explicit coordinates), every
// page is linked from somewhere indexed, and a noindex guide stays out of the
// sitemap. Unsourced numbers are a page-review matter, not testable here.

import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const guides = JSON.parse(readFileSync(join(ROOT, 'data', 'guides.json'), 'utf8')).guides;
const dims = JSON.parse(readFileSync(join(ROOT, 'src', 'data', 'mapImages.json'), 'utf8'));
const page = (slug) => readFileSync(join(ROOT, 'src', 'pages', `${slug}.astro`), 'utf8');
// 17-mile-drive's page is held back until browser-verified; it joins SLUGS when committed.
const SLUGS = ['point-lobos', 'carmel-beach', '17-mile-drive'].filter((s) => existsSync(join(ROOT, 'src', 'pages', `${s}.astro`)));
const NOINDEX = new Set(['17-mile-drive']);

describe('v9.B guides', () => {
  it('both indexable guides are present', () => {
    expect(SLUGS).toEqual(expect.arrayContaining(['point-lobos', 'carmel-beach']));
  });

  it('every v9.B guide has a page, a map and an OG card', () => {
    for (const s of SLUGS) {
      expect(dims[`${s}-map`], s).toBeTruthy();
      expect(existsSync(join(ROOT, 'public', 'maps', `og-${s}.png`)), s).toBe(true);
    }
  });

  it('every numbered stop and gate resolves to a point on its map', () => {
    for (const [slug, g] of Object.entries(guides)) {
      if (!g.stops) continue;
      const geo = JSON.parse(readFileSync(join(ROOT, 'data', 'geo', 'guides', `${slug}.json`), 'utf8'));
      const ids = new Set(geo.points.map((p) => p.osm));
      for (const x of [...g.stops, ...(g.gates ?? [])]) {
        expect(Boolean(x.ll) || ids.has(x.osm), `${slug}: ${x.n}`).toBe(true);
      }
    }
  });

  it('the map legend order matches the numbers the page text uses', () => {
    // Pages cite stops as "(5 on the map)" / "(9 and 10)"; spot-check the ones that do.
    const lobos = guides['point-lobos'].stops.map((x) => x.n);
    expect(lobos[4]).toBe('Sea Lion Point lot');
    expect(lobos[3]).toBe('Piney Woods');
    expect(lobos.slice(8, 10)).toEqual(['China Cove', 'Gibson Beach']);
    const carmel = guides['carmel-beach'].stops.map((x) => x.n);
    expect(carmel[0]).toMatch(/^Ocean Avenue/);
    expect(carmel[1]).toMatch(/^10th Avenue/);
    expect(carmel[2]).toMatch(/Santa Lucia/);
    expect(carmel[3]).toMatch(/^Martin Way/);
    expect(carmel[4]).toMatch(/^Carmel River State Beach lot/);
  });

  it('only the unverified guide is noindex', () => {
    for (const s of SLUGS) {
      expect(/\bnoindex\b/.test(page(s)), s).toBe(NOINDEX.has(s));
    }
    const cfg = readFileSync(join(ROOT, 'astro.config.mjs'), 'utf8');
    if (SLUGS.includes('17-mile-drive')) expect(cfg).toContain("!page.endsWith('/17-mile-drive/')");
  });

  it('indexed guides are linked from the Carmel hub and /events/', () => {
    const hub = readFileSync(join(ROOT, 'src', 'pages', 'things-to-do', 'carmel.astro'), 'utf8');
    const events = readFileSync(join(ROOT, 'src', 'pages', 'events', 'index.astro'), 'utf8');
    for (const s of SLUGS.filter((x) => !NOINDEX.has(x))) {
      expect(hub, s).toContain(`href: "/${s}/"`);
      expect(events, s).toContain(`href="/${s}/"`);
    }
  });

  it('built pages carry their H1, FAQ and map in the raw HTML', () => {
    for (const s of SLUGS) {
      const f = join(ROOT, 'dist', s, 'index.html');
      if (!existsSync(f)) continue;
      const html = readFileSync(f, 'utf8');
      expect(html.match(/<h1/g)?.length, s).toBe(1);
      expect(html, s).toContain('"@type":"FAQPage"');
      expect(html, s).toContain(`/maps/${s}-map`);
    }
  });
});
