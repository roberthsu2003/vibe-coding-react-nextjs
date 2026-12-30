import test from 'node:test'
import assert from 'node:assert/strict'
import { report } from './report.js'

test('空清單與補貨邊界', () => {
  assert.deepEqual(report([]), { total: 0, low: [] })
  assert.deepEqual(report([{ name: '茶', stock: 5 }]), { total: 5, low: [] })
  assert.deepEqual(report([{ name: '茶', stock: 4 }]), { total: 4, low: ['茶'] })
})
