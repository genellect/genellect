# Profile artwork

Generates the root `README.md` and everything in `assets/light/`. Text on the profile is drawn into images, so edit it here rather than in the root `README.md`, which is overwritten.

## Set up

```bash
cd tools/profile
npm install
npx playwright install chromium
pip install -r requirements.txt
```

## Change copy or technologies

Edit `content.js`, then run:

```bash
npm run tiles
```

A new technology also needs its logo in `assets/stack/`, in the same format as the existing files. The command reports any text that no longer fits.

## Change the animated name

Edit `relief.js` for the lettering and light, then check a few frames in `.frames/`:

```bash
node hero.js 24,48,84
```

Render the white animation once, then colour and encode it for both GitHub themes. The colours are in `images.py`. This takes about 7 minutes:

```bash
npm run hero
```
