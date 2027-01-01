import { test } from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { projects } from '../src/content/projects.ts';
import { filters } from '../src/content/types.ts';
import { gallery, findProject, nextProject } from '../src/lib/gallery.ts';

test('the six original projects each have the right destination', () => {
  const destinations = {
    ParkEzy: 'parkezy.in',
    'TypIQ 75': 'typiq-keyboard.iamshubham.in',
    'Halide Atelier': 'halide-atelier.iamshubham.in',
    'The Last Lamplighter': 'the-last-lamplighter.iamshubham.in',
    'Verbena Kitchen': 'verbena-kitchen.iamshubham.in',
    Nivaas: 'nivaas.iamshubham.in',
  };
  for (const [title, host] of Object.entries(destinations)) {
    assert.equal(projects.find((p) => p.title === title)?.links[0][1], 'https://' + host + '/');
  }
});

test('every thumbnail, card and dialog uses bundled images', () => {
  for (const p of projects) {
    const art = p.art.kind === 'phones' ? p.art.images : [p.art.src];
    for (const file of [p.thumb, ...art, ...p.shots.map(([src]) => src)]) {
      assert.ok(statSync('public/assets/' + file).size > 0, file);
    }
    for (const [, href] of p.links) assert.equal(new URL(href).protocol, 'https:');
  }
});

test('project URLs are unique and regular anchors never open a dialog', () => {
  for (const p of projects) {
    assert.match(p.id, /^[a-z0-9-]+$/);
    assert.equal(findProject(projects, '#project/' + p.id), p);
  }
  assert.equal(findProject(projects, '#work'), undefined);
  assert.equal(findProject(projects, '#project/unknown'), undefined);
});

test('each category contains the expected projects and cycles in order', () => {
  for (const filter of filters) {
    const { visible, fill } = gallery(projects, filter);
    const expected = projects.filter((p) => filter === 'All' || p.filters.includes(filter));
    assert.deepEqual(visible, expected);
    assert.ok(visible.length > 0);
    assert.equal(visible.filter((p) => !p.wide && p !== fill).length % 2, 0);
    if (visible.length > 1)
      visible.forEach((p, i) =>
        assert.equal(nextProject(projects, visible, p), visible[(i + 1) % visible.length]),
      );
  }
});
