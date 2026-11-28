# Seoul Fresh Market

A one-page menu for Kyung Sung - Seoul Fresh Market, 690 N Wickham Rd, Melbourne, FL 32935, (321) 205-9599. Facebook: https://www.facebook.com/seoulfreshmarket. Hours are Monday 9:30 AM–6 PM, Tuesday through Saturday 9:30 AM–7:30 PM, and Sunday 10 AM–6 PM. The menu is the picture of the counter's menu board. Each dish on that picture orders on DoorDash. There is no cart, no checkout, no accounts, and no server.

## DoorDash

The header **Order on DoorDash** button and each of the nine dishes on the menu board call `orderOnDoorDash()` in `script.js`. That function opens one store URL in a new tab. There are no per-item DoorDash links.

The URL is a single constant at the top of `script.js`:

```js
const DOORDASH_STORE_URL = "";
```

The real DoorDash store URL drops into that one constant later. Until then, leave it as an empty string or `"#"`. The controls stay on the page, and a click does not navigate anywhere.

## Deploy on Vercel

The site is static files at the repository root. There is no build step.

1. In Vercel, import this GitHub repository.
2. Leave the root directory as the repository root.
3. Set the framework preset to **Other**.
4. Leave the build command empty.
5. Leave the output directory empty so Vercel serves this folder.
6. Deploy.

To look at it on your own computer, open `index.html`, or serve this folder:

```bash
python3 -m http.server
```
