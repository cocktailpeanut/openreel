# OpenReel Video Pinokio Launcher

OpenReel Video is a professional browser-based video editor and open source CapCut alternative. It runs locally in your browser with React, TypeScript, WebCodecs, and WebGPU, so project media stays on your machine.

## Use

1. Click **Install** to clone `Augani/openreel-video` into `app/` and install the workspace dependencies with `pnpm`.
2. Click **Start** to launch the OpenReel Vite development server on `127.0.0.1` using an available Pinokio port.
3. Open **Open Web UI** when it appears. Chrome or Edge is recommended for the best WebCodecs and WebGPU support.
4. Use **Update** to pull the latest OpenReel source and reinstall dependencies.
5. Use **Reset** to remove the cloned app and start over.

## Programmatic Access

OpenReel is a client-side editor, not a backend editing API. The launcher serves the web app locally; editing, project storage, rendering, and export happen in the browser through Web APIs such as IndexedDB, WebCodecs, and WebGPU.

Use the URL shown by **Open Web UI** as `OPENREEL_URL`.

### JavaScript

```javascript
const url = process.env.OPENREEL_URL || "http://127.0.0.1:5173"
const res = await fetch(url)
console.log(res.status, await res.text())
```

### Python

```python
import os
import requests

url = os.environ.get("OPENREEL_URL", "http://127.0.0.1:5173")
response = requests.get(url, timeout=10)
print(response.status_code, response.text[:200])
```

### Curl

```bash
curl "$OPENREEL_URL"
```

For automated browser workflows, point Playwright, Puppeteer, or Selenium at `OPENREEL_URL` and interact with the editor UI directly.
