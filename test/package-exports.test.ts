import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

test('exports 仅声明 ESM 产物', () => {
    const rootExport = pkg.exports['.']
    expect(rootExport.import).toBe('./dist/index.mjs')
    expect(rootExport.types).toBe('./dist/index.d.ts')
    expect(rootExport).not.toHaveProperty('require')
    expect(pkg.type).toBe('module')
})
