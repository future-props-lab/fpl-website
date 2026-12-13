import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import test from 'node:test';
import workshops from '../src/data/workshops.json' with { type: 'json' };
import { docsLinks, workshopCards } from '../src/catalog.ts';

const docs = docsLinks('https://docs.example.org/fpl///', true);

test('开发使用本机文档，部署保留站点子路径', () => {
  assert.equal(docsLinks(undefined, false).home, 'http://localhost:4322');
  assert.equal(docs.home, 'https://docs.example.org/fpl');
  assert.equal(docs.quickStart, docs.home + '/docs/current/guides/quick-start/');
  assert.equal(docs.components, docs.home + '/docs/current/development/frontend-components/');
  assert.equal(docs.workspace, docs.home + '/docs/current/development/workspace/#核对工坊版本');
  assert.equal(docs.core, docs.home + '/docs/current/guides/core/');
  assert.equal(docs.course, docs.home + '/docs/current/development/course/');
  assert.equal(docs.contributing, docs.home + '/docs/current/development/contributing/');
});

test('工程包、素材和知识库备份分别指向对应指南，保留部署子路径和章节', () => {
  assert.equal(docs.projectImport, docs.home + '/docs/current/guides/workflows/#如何导入工程包副本');
  assert.equal(docs.galgameAssetImport, docs.home + '/docs/current/workshops/galgame-workshop/#切换面板后核对上传的素材');
  assert.equal(docs.knowledgeImport, docs.workshop('thought-workshop') + '#从备份导入知识库');
});

test('生产配置拒绝空值、本机地址和不适合拼接文档路径的 URL', () => {
  for (const url of [undefined, '', '/docs', 'file:///abc', 'http://localhost:4322',
    'http://localhost.', 'http://127.1', 'http://[::1]', 'http://0.0.0.0',
    'https://user@example.org', 'https://docs.example.org/?preview', 'https://docs.example.org/#section']) {
    assert.throws(() => docsLinks(url, true), /NEXT_PUBLIC_DOCS_URL/);
  }
});

test('每个工坊有插画、图标、文档入口和对应的源码仓库', () => {
  assert.ok(workshops.length);
  for (const card of workshopCards(workshops, docs)) {
    assert.ok(card.Icon);
    assert.ok(statSync(new URL('../public' + card.image, import.meta.url)).isFile());
    assert.equal(card.guide, docs.home + '/docs/current/workshops/' + card.slug + '/');
    assert.equal(card.repository, 'https://github.com/future-props-lab/' + card.slug);
  }
});

test('工坊标识和图标错误必须在构建时暴露', () => {
  const [first] = workshops;
  assert.throws(() => workshopCards([first, first], docs), /重复/);
  assert.throws(() => workshopCards([{ ...first, slug: '../' }], docs), /slug/);
  assert.throws(() => workshopCards([{ ...first, icon: 'constructor' }], docs), /图标/);
});
