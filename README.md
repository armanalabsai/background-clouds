# background-clouds

[![ARL check](https://arlcoin.io/api/v1/verifications/0xb2566747a722e9cbe97bf74eb358d37da5fd1b961615b14396b101b023023adb/badge.svg)](https://arlcoin.io/verify/?id=0xb2566747a722e9cbe97bf74eb358d37da5fd1b961615b14396b101b023023adb)

`background-clouds` adds a lightweight, animated low-poly cloud bank behind a website. It uses a single canvas, has no runtime dependencies, pauses motion when the user prefers reduced motion, and exposes lifecycle methods for single-page apps.

![Animated low-poly cloud background](https://raw.githubusercontent.com/paradise-runner/background-clouds/refs/heads/main/background-clouds.png)

## Install

```sh
npm install background-clouds
```

## Use

```js
import { createCloudBackground } from "background-clouds";

const clouds = createCloudBackground({
  canvas: document.querySelector("#background-clouds"),
  seed: "my-site",
  speed: 0.8,
  opacity: 0.9
});

// Later, for example when unmounting a route:
clouds.destroy();
```

```html
<canvas id="background-clouds" aria-hidden="true"></canvas>
```

```css
#background-clouds {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: -1;
}
```

The canvas must be available before calling `createCloudBackground`. The returned controller has `start()`, `stop()`, `resize()`, `setSeed(seed)`, and `destroy()` methods. `seed` may be a string or number; using the same seed produces the same cloud layout. `speed` and `opacity` default to `1` and accept non-negative numbers.

## Options

| Option | Default | Description |
| --- | ---: | --- |
| `canvas` | required | The `<canvas>` element to render into. |
| `seed` | random | A stable string or number for deterministic cloud placement. |
| `speed` | `1` | Drift multiplier. Set to `0` for still clouds. |
| `opacity` | `1` | Overall cloud opacity multiplier. |
| `pixelRatio` | `2` | Maximum device-pixel ratio used for rendering. |
| `reducedMotion` | media query | Set explicitly to override `prefers-reduced-motion`. |

The package owns only the canvas pixels. Set the canvas’s stacking order, background color, and positioning in your site CSS.
