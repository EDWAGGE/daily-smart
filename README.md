# Daily Smart

A small learning app that gives one surprise lesson a day.

- `app/`: the app itself (page, styles, code and icons)
- `lessons/`: one file per lesson, plus `index.json` with how many there are
- `worker/`: the WhatsApp bot, which runs on Cloudflare
- `config.json`: the start date, and the bot's number and address (nothing secret)
- `SETUP_BOT.md`: how to switch the bot on
- `LESSON_SPEC.md`: the rules for writing lessons
- `index.html`: sends visitors to `app/`

## Try it on your computer

Run this in the project folder, then open http://localhost:8765 in a browser:

```
python -m http.server 8765 --bind 127.0.0.1
```

## Test the bot

```
cd worker
npm test
```
