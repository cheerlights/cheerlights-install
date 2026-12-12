# CheerLights install page

The static page served at [install.cheerlights.com](https://install.cheerlights.com/).
Pick a device to get the one step that sets it up for [CheerLights](https://cheerlights.com) and a link to its full guide.

- Covers ESP32 and ESP8266 boards, the Pimoroni Galactic Unicorn and Plasma Stick, WLED, Home Assistant, the Elgato Stream Deck, the Android app, a terminal, an AI assistant, and a web page.
- Shows the live CheerLights color at the top of the page.

## Short addresses

Each device has its own address for use in a video, on a sticker, or in a README:

```text
install.cheerlights.com/esp32
install.cheerlights.com/unicorn
install.cheerlights.com/plasma
install.cheerlights.com/wled
install.cheerlights.com/home-assistant
install.cheerlights.com/stream-deck
install.cheerlights.com/android
install.cheerlights.com/terminal
install.cheerlights.com/ai
install.cheerlights.com/web
install.cheerlights.com/uv
```

- A device address opens the page at that device, with its bulb lit.
- `/uv` opens the section that installs uv, which the Galactic Unicorn, Plasma Stick, and terminal steps need.

## Run it locally

The page is plain HTML, CSS, and JavaScript with no build step.
Serve the folder from its root, because the page and the short addresses use root paths:

```bash
uv run --no-project python -m http.server 8775
```

Open http://127.0.0.1:8775/.

## Add a device

1. Add a tile to the `nav.picker` list and an `article.device` with the same `id` in `index.html`.
2. Add a 480 by 480 photo as `images/<id>.jpg`, with its metadata removed.
3. Add the short address: copy `unicorn/index.html` to `<id>/index.html` and change each `#unicorn` to `#<id>`.

## Firmware install page

The firmware install page stays at [cheerlights.github.io/cheerlights-firmware](https://cheerlights.github.io/cheerlights-firmware/), because firmware builds carry that address.
This page links to it.

## License

MIT. See [LICENSE](LICENSE).
