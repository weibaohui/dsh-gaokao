import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const source = readFileSync(join(root, 'client/index.js'), 'utf8')

function zValue(className) {
  const pattern = new RegExp(`\\.${className}\\s*\\{[^{}]*z-index\\s*:\\s*(\\d+)`)
  const match = source.match(pattern)
  assert.match(source, pattern, `.${className} 应显式声明层级`)
  return Number(match[1])
}

test('浮动层级低于宿主 0.3.0 设置弹窗，避免遮挡设置按钮', () => {
  assert.equal(zValue('gk-root'), 900)
  assert.equal(zValue('gk-mini-slot'), 900)
  assert.equal(zValue('gk-mini-root'), 900)
})

test('发布 bundle 与源码层级保持同步', () => {
  const bundle = readFileSync(join(root, 'client/bundle-mc.js'), 'utf8')
  assert.equal(bundle.includes('z-index:900'), true)
  assert.equal(bundle.includes('z-index:1200'), false)
})
