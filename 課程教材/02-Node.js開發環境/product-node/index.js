import { readFileSync } from 'node:fs'
import colors from 'picocolors'
import { report } from './report.js'

const items = JSON.parse(readFileSync('products.json', 'utf8'))
const { total, low } = report(items)
console.log('庫存合計', total)
console.log(colors.yellow('低庫存'), low.join('、') || '無')
