# squish-image demo

A Next.js demo app for [squish-image](https://www.npmjs.com/package/squish-image) — zero-dependency client-side image compression.

Pick an image, see the original vs compressed side by side with sizes and savings percentage.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## How it works

```js
import { squish } from "squish-image";

const file = input.files[0];          // 3.5 MB JPG
const { blob } = await squish(file);  // ~200 KB WebP
```

That's it. One function. No backend. No dependencies.

## Links

- [squish-image on npm](https://www.npmjs.com/package/squish-image)
- [squish-image on GitHub](https://github.com/devansh-ar/squish-image)
