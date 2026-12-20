import test from 'node:test';
import assert from 'node:assert/strict';
import { projects, filterProjects, getDownloadUrl, parseRoute, getInitialTheme } from '../src/projects.js';

test('OWUI Ultimate is first; E-Z Topology plans Maya, not as a current platform', () => {
  assert.equal(projects[0].name, 'OWUI Ultimate');
  assert.deepEqual(projects.map((p) => p.tier), ['paid', 'paid', 'free', 'free']);
  assert.equal(projects.length, 4);
  const topology = projects.find((p) => p.id === 'ez-topology');
  assert.equal(topology.documentationUrl, '#/docs/ez-topology');
  assert.deepEqual(topology.platforms, ['3ds Max']);
  assert.deepEqual(topology.plannedPlatforms, ['Maya']);
  assert.equal(new Set(projects.map((p) => p.id)).size, projects.length);
});

test('available means a web app, listing or approved download, including beta releases', () => {
  assert.deepEqual(filterProjects(projects, 'available'), projects.filter((p) => p.status !== 'coming-soon'));
  const topology = projects.find((p) => p.id === 'ez-topology');
  assert.deepEqual(filterProjects([{ ...topology, downloadUrl: null }], 'available'), []);
  const released = { ...topology, downloadUrl: 'https://example.com/releases/tool.zip' };
  assert.deepEqual(filterProjects([released, ...projects], 'available'), [released, ...projects.filter((p) => p.status !== 'coming-soon')]);
  for (const downloadUrl of ['javascript:alert(1)', '/missing.zip', 'http://example.com/tool.zip', 'not a url']) {
    assert.equal(getDownloadUrl({ downloadUrl }), null);
  }
});

test('filters preserve ordering and expose the expected development projects', () => {
  assert.deepEqual(filterProjects(projects, 'all'), projects);
  assert.deepEqual(filterProjects(projects, 'development'), []);
  assert.deepEqual(filterProjects(projects, 'unknown'), projects);
});

test('static hash routes support direct links and reject malformed paths', () => {
  for (const hash of ['', '#', '#/', '#/tools']) assert.equal(parseRoute(hash).page, 'tools');
  assert.equal(parseRoute('#/about').page, 'about');
  assert.equal(parseRoute('#/contact').page, 'contact');
  assert.equal(parseRoute('#/tools/ez-topology').project.name, 'E-Z Topology');
  assert.equal(parseRoute('#/docs/ez-topology').page, 'documentation');
  assert.equal(parseRoute('#/docs/ez-topology?section=patches').section, 'patches');
  for (const hash of ['#/tools/unknown', '#/tools/segmentation', '#/tools/generate-mesh', '#/tools/%zz', '#/tools/../../about', '#/tutorials']) {
    assert.equal(parseRoute(hash).page, 'not-found');
  }
});

test('theme uses explicit preference before the system and survives blocked storage', () => {
  assert.equal(getInitialTheme({ getItem: () => 'dark' }, false), 'dark');
  assert.equal(getInitialTheme({ getItem: () => 'light' }, true), 'light');
  assert.equal(getInitialTheme({ getItem: () => 'unknown' }, true), 'dark');
  assert.equal(getInitialTheme({ getItem: () => { throw new Error('blocked'); } }, false), 'light');
  assert.equal(getInitialTheme(undefined, true), 'dark');
});
