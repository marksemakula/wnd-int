import { execSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const readTree = (folder) =>
  readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(tsx?|css)$/.test(entry.name) && !entry.name.includes('.test.'))
    .map((entry) => readFileSync(join(entry.parentPath, entry.name), 'utf8'))
    .join('\n')

const findRounded = (css) =>
  [...css.matchAll(/border(?:-[a-z]+)*-radius:\s*([^;}]+)/g)].filter(([, value]) => value.trim() !== '0')

const SOURCE_FACTS = [
  '630–655 W', '715–740 W', '780–805 W', '690–710 W', '~2.34 MWh', '~2.28 MWh', 'NG12-GG 650', 'NG12-GG 740', 'NG12-GG 805', 'HG12-GG',
  '30–40%', '−0.24%', '−0.30%', '1 MWp', '2.28 MWh', '270–350 kW', '60–300 kW', '500 kW–1 MW', '240 kW', 'IEC 61215', 'IEC 61730', 'CEC',
  'IEC 62619', 'IEC 63056', 'IEC 62620', 'UN38.3', 'UL 9540A', 'Modern Slavery Act 2018', '15-year', '30-year', '87.4%', '90.3%',
  '8,000 cycles', 'C5-M', 'black start', 'Rayong', 'Samut Prakan', 'Bangkok', 'natt@wndinternational.com', 'matt@wndinternational.com', 'wayne@wndinternational.com',
]

const checks = {
  build: () => execSync('npm run build', { stdio: 'inherit' }),
  test: () => execSync('npm test', { stdio: 'inherit' }),
  corners: () => {
    if (findRounded('a { border-radius: 4px }').length !== 1) throw new Error('The corner check cannot detect a rounded corner')
    const rounded = findRounded(readTree('src'))
    if (rounded.length) throw new Error(`Rounded corners: ${rounded.map(([rule]) => rule).join(', ')}`)
  },
  colours: () => {
    const findGradients = (code) => code.match(/gradient\s*\(|<(linear|radial)Gradient/gi) ?? []
    if (findGradients('background: linear-gradient(red, blue)').length !== 1) throw new Error('The colour check cannot detect a gradient')
    if (findGradients(readTree('src')).length) throw new Error('A gradient is in use')
  },
  facts: () => {
    const source = readTree('src')
    const missing = SOURCE_FACTS.filter((fact) => !source.includes(fact))
    if (missing.length) throw new Error(`Missing facts: ${missing.join(', ')}`)
  },
  photos: () => {
    const photos = new Set(readTree('src').match(/assets\/[\w-]+\.(jpg|webp)/g))
    const greyscale = /\.photo \{[^}]*grayscale\(1\)/.test(readFileSync('src/styles.css', 'utf8'))
    const images = readTree('src').match(/<img [^>]*>/g) ?? []
    if (photos.size > 2 || !greyscale || images.some((tag) => !/className="(photo|photo-cutout|footer-credit-logo|store-icon|brand-logo brand-logo-(white|black))"/.test(tag))) throw new Error('Photograph rule broken')
  },
}

const [name] = process.argv.slice(2)
if (!(name in checks)) throw new Error(`Choose a check: ${Object.keys(checks).join(', ')}`)
checks[name]()
console.log(`${name} verified`)
