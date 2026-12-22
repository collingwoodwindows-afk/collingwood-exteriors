// Sizes every photo once, with the content hash in the name. node src/photos.mjs   ONLY=id,id redoes just those
import { createRequire } from 'node:module'; import { createHash } from 'node:crypto'; import { mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync, unlinkSync } from 'node:fs'; import { homedir } from 'node:os';
const sharp = createRequire(homedir() + '/sites/tools/x.js')('sharp'), ROOT = homedir() + '/sites/ext-redesign/', SRC = ROOT + 'src/originals/', OUT = ROOT + 'public/a/', MAN = ROOT + 'src/photos.json'; mkdirSync(OUT, { recursive: true });
const ONLY = process.env.ONLY?.split(','), man = ONLY || process.env.MORE ? JSON.parse(readFileSync(MAN, 'utf8')) : {}, keep = new Set(), hash = b => createHash('md5').update(b).digest('hex').slice(0, 8);
// materials: [quality, linear a, linear b per channel, colour matrix or null]
const TEX = { 'tex-chip': [70, .86, [58, 55, 46]], 'tex-granite': [66, .185, [10.5, 11.2, 9]], 'tex-face': [72, 1.02, [6, 4, 2]], 'tex-pale': [60, 1, [2, 2, 1]], 'tex-gravel': [68, .92, [20, 18, 12]], 'tex-soil': [66, 1.05, [2, -6, -26]], 'tex-sand': [66, .9, [12, 12, 2]], 'tex-grass': [66, .95, [-8, -6, -4]] };
const W = id => id.startsWith('hj-') ? [480, 960, 1600] : /^(walk|porch|steps|deck)-(before|after)$/.test(id) ? [640, 1100, 1600, 2100] : [420, 760, 1200, 1800], Q = { 'granite-close': 46, 'granite-raw': 46, 'river': 42 };
const all = readdirSync(SRC).filter(f => /\.(jpg|png|webp)$/.test(f)).map(f => [f.replace(/\.\w+$/, ''), f]);
for (const [id, file] of all) {
  if (ONLY && !ONLY.includes(id)) continue; if (process.env.MORE && man[id]) { man[id].forEach((l, i) => { i < 2 && keep.add(l[1].slice(3)); keep.add(l[1].slice(3).replace('.webp', '.avif')); }); continue; }
  if (TEX[id]) { const [q, a, b] = TEX[id], buf = await sharp(SRC + file).linear([a, a, a], b).webp({ quality: q, effort: 6 }).toBuffer(), m = await sharp(buf).metadata(), n = `${id}.${hash(buf)}.webp`; writeFileSync(OUT + n, buf); keep.add(n); man[id] = [[m.width, '/a/' + n, m.height, Math.round(buf.length / 1024)]]; continue; }
  const src = sharp(SRC + file).rotate(), m = await src.metadata(), raw = await src.toColourspace('srgb').png({ compressionLevel: 1 }).toBuffer(), list = [];
  for (const w0 of W(id)) {
    const w = Math.min(w0, m.width); if (list.some(l => l[0] === w)) continue; const h = Math.round(m.height * w / m.width), o = sharp(raw).resize({ width: w, kernel: 'lanczos3' }).sharpen({ sigma: .6, m1: .35, m2: .7 });
    const b = await o.clone().webp({ quality: Q[id] ? Q[id] + 18 : w > 1300 ? 68 : 74, effort: 3 }).toBuffer(), n = `${id}-${w}.${hash(b)}.webp`, av = n.replace('.webp', '.avif'); if (list.length < 2) { writeFileSync(OUT + n, b); keep.add(n); } keep.add(av); // older browsers get the two smaller webp sizes, everything else gets avif
    if (!existsSync(OUT + av)) writeFileSync(OUT + av, await o.clone().avif({ quality: Q[id] || (w > 1300 ? 46 : 52), effort: 2 }).toBuffer()); list.push([w, '/a/' + n, h, Math.round(b.length / 1024)]);
  }
  man[id] = list; writeFileSync(MAN, JSON.stringify(man));
}
if (!ONLY) for (const f of readdirSync(OUT)) if (/\.(webp|avif)$/.test(f) && !keep.has(f)) unlinkSync(OUT + f);
writeFileSync(MAN, JSON.stringify(man)); console.log(Object.keys(man).length, 'photos', readdirSync(OUT).length, 'files');
