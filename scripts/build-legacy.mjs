// পুরনো inline স্ক্রিপ্টগুলো minify করে একটি JS মডিউলে রাখে (গ্লোবাল নাম অপরিবর্তিত, যাতে onclick="..." কাজ করে)
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { minify } from 'terser'

const files = readdirSync('src/legacy').filter(f => f.endsWith('.js')).sort()
const out = []
for (const f of files) {
  const code = readFileSync(`src/legacy/${f}`, 'utf8')
  const r = await minify(code, {
    toplevel: false,            // টপ-লেভেল নাম রাখো (গ্লোবাল ফাংশন)
    compress: { passes: 2 },
    mangle: true,
    format: { comments: false },
    sourceMap: false
  })
  if (!r.code) throw new Error('minify failed: ' + f)
  out.push(r.code)
  console.log(f, code.length, '->', r.code.length)
}
writeFileSync('src/legacy.generated.js', 'export default ' + JSON.stringify(out) + '\n')
