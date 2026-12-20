#!/usr/bin/env node
/**
 * Sync the public outlet menu from the FitKhao backend into the website.
 *
 *   node scripts/sync-menu.mjs                 # fetch live from the API
 *   node scripts/sync-menu.mjs ./dishes.json   # use a saved API response
 *
 * Output:
 *   src/data/menu.generated.json   sanitised dish data (no cost price, no internal ids)
 *   public/dishes/<slug>.webp      optimised dish photography
 *
 * Only customer-facing fields are written. Never add costPrice, kitchen ids
 * or ingredient quantities to the generated file.
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const API_BASE =
  process.env.FITKHAO_API_BASE ??
  "https://fitkhao-cbacb6hnb6b0dpab.centralindia-01.azurewebsites.net";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const outJson = path.join(root, "src/data/menu.generated.json");
const outImg = path.join(root, "public/dishes");

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/\*\s*2/g, "x2")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const round1 = (n) => Math.round(n * 10) / 10;

/** Nutrition is shown only when the numbers are internally consistent. */
function cleanNutrition(n) {
  if (!n) return null;
  const { kcal = 0, protein = 0, carbs = 0, fat = 0, fiber = 0 } = n;
  if (kcal < 50 || protein <= 0) return null;
  const fromMacros = protein * 4 + carbs * 4 + fat * 9;
  // Reject rows where macros and calories disagree badly (data-entry errors).
  if (fromMacros > 0 && (kcal < fromMacros * 0.6 || kcal > fromMacros * 1.6)) return null;
  return {
    kcal: Math.round(kcal),
    protein: round1(protein),
    carbs: round1(carbs),
    fat: round1(fat),
    ...(fiber > 0 ? { fiber: round1(fiber) } : {}),
  };
}

function tidyName(name) {
  return name
    .replace(/\s+/g, " ")
    .replace(/Protine/gi, "Protein")
    .replace(/Vegitarian/gi, "Vegetarian")
    .replace(/Warp\b/g, "Wrap")
    .replace(/Corriander/gi, "Coriander")
    .replace(/Chowmin/gi, "Chowmein")
    .replace(/Stake/g, "Steak")
    .replace(/Polao/g, "Pulao")
    .replace(/\*\s*2/g, "(2 pcs)")
    .trim()
    .split(" ")
    .map((w, i) =>
      i > 0 && /^(with|and|of|in)$/i.test(w)
        ? w.toLowerCase()
        : /^(gf|pcs\)?)$/i.test(w)
          ? w.replace(/^gf$/i, "GF")
          : w.charAt(0).toUpperCase() + w.slice(1),
    )
    .join(" ");
}

async function loadDishes(file) {
  if (file) return JSON.parse(await fs.readFile(file, "utf8"));
  const res = await fetch(`${API_BASE}/api/adm/outlet-dish`);
  if (!res.ok) throw new Error(`Menu API returned ${res.status}`);
  return res.json();
}

async function main() {
  const raw = await loadDishes(process.argv[2]);
  const dishes = raw.data.dishes.filter((d) => d.isActive && d.imageUrl);
  await fs.mkdir(outImg, { recursive: true });

  const out = [];
  const seen = new Set();
  let i = 0;
  for (const d of dishes) {
    const name = tidyName(d.name);
    let slug = slugify(name);
    if (seen.has(slug)) slug = `${slug}-${d.dishCode.toLowerCase()}`;
    seen.add(slug);

    const file = path.join(outImg, `${slug}.webp`);
    try {
      await fs.access(file);
    } catch {
      // Optional local cache of original images: IMG_CACHE=<dir> with <dishCode>.src files.
      let buf = null;
      if (process.env.IMG_CACHE) {
        buf = await fs.readFile(path.join(process.env.IMG_CACHE, `${d.dishCode}.src`)).catch(() => null);
      }
      if (!buf) {
        const r = await fetch(d.imageUrl);
        if (!r.ok) {
          console.warn(`skip image ${d.dishCode}: ${r.status}`);
          continue;
        }
        buf = Buffer.from(await r.arrayBuffer());
      }
      try {
        await sharp(buf)
          .resize({ width: 1100, height: 1100, fit: "cover", position: "centre" })
          .webp({ quality: 76 })
          .toFile(file);
      } catch (e) {
        console.warn(`skip image ${d.dishCode}: ${e.message}`);
        continue;
      }
    }
    const meta = await sharp(file).metadata();

    const types = d.dishType.map((t) => t.dishType);
    const diet = types.includes("Vegan")
      ? "vegan"
      : types.includes("Non-Veg")
        ? "non-veg"
        : types.includes("Eggetarian")
          ? "egg"
          : "veg";
    const lower = d.name.toLowerCase();
    const glutenFree = /^gf\b|gluten free/.test(lower);
    const nutrition = cleanNutrition(d.nutritionalValue);
    const meals = Object.entries(d.applicableDishCategory ?? {})
      .filter(([, v]) => v)
      .map(([k]) => k);

    out.push({
      id: d.dishCode,
      slug,
      name,
      category: d.category.name.replace("Indo - Chinese", "Indo-Chinese"),
      diet,
      glutenFree,
      treat: /cheat meal/i.test(d.name),
      meals,
      price: Math.round(d.discountPrice || d.marketPrice),
      mrp: Math.round(d.marketPrice),
      serving: d.serving ?? 1,
      nutrition,
      ingredients: (d.ingredients ?? [])
        .map((x) => x.ingredientName?.replace(/\bJulian\b/i, "Julienne").trim())
        .filter(Boolean),
      image: `/dishes/${slug}.webp`,
      imageWidth: meta.width,
      imageHeight: meta.height,
    });
    if (++i % 20 === 0) console.log(`${i}/${dishes.length}`);
  }

  out.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
  await fs.writeFile(
    outJson,
    JSON.stringify({ syncedAt: new Date().toISOString().slice(0, 10), dishes: out }, null, 1),
  );
  console.log(`Wrote ${out.length} dishes to ${path.relative(root, outJson)}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
