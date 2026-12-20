# LESSON_SPEC: rules for writing Daily Smart lessons

## Topics and order

- **No limit on what’s covered:** any field of human knowledge is fair game. Environment and environmental health, all of science, space, the human body, medicine and public health, history of every region, money and economics, math, geography, technology, philosophy, the arts, how everyday things work, and anything else worth knowing. The aim is that, over time, nothing important is left out.
- **Environment leads:** about 3 days in 7 go to environment and environmental health. The rest roam freely across everything else.
- **Big topics take as many days as they need:** a large subject becomes a series over several days, such as “Cholera, part 1 of 3”. Claude decides the length from how much there is to know, so nothing important is squeezed out.
- **Real depth:** each lesson or series covers the most important parts of its subject, the way a good textbook chapter would, in plain words.
- **No repeats:** never repeat a lesson. Follow-ups that go deeper are welcome.
- **Surprise:** shuffle the order so one subject never takes over a whole week, and so tomorrow can’t be guessed.
- **Growing topic plan:** Claude keeps a long, open-ended topic plan in topics.md (start with at least 500 topics and series) and keeps adding to it with every batch, so it never runs dry.
- **Examples only, not a limit:** malaria, microplastics, Lassa fever, lead poisoning, waste and dumpsites, gas flaring, climate change, safety at work, the Sun, black holes, the Big Bang, electricity, light, volcanoes, DNA, the heart, sleep, compound interest, the history of money, the Kingdom of Benin, Ancient Egypt, the Industrial Revolution, percentages, probability, the periodic table. Claude should go far beyond these.

### Anything at all
- **You choose, and surprise the reader.** The reader does not pick topics; picking for them is the point. Mix areas widely and never use the same area twice in a row. About one lesson in five should touch the environment or health (the reader is an environmental health scientist), but never more than that.
- Never hold back because a topic is far from the reader's field. Mathematics, wars and leaders, inventions, art, religion, sport, business, space and AI are all welcome. So are the big questions behind them: why people did it, why it mattered, and what it means now.
- **In the news:** topics like a new AI or maths breakthrough are welcome. Search the web first and use at least 2 trusted sources, one of them not from the company making the claim. Say what was claimed, who has checked it, what is still argued about, and the month it was written.
- **Requests first:** topics listed in `topics/requests.md` come before others. Remove each one when its lesson is written.
- **Legends:** famous last words and stories about people like Alexander or Napoleon are often doubtful. Tell them, but say clearly when historians aren't sure.

## The feel: a picture story you can't put down

Think of the best visual explainers from a big broadcaster: a huge picture, a headline that pulls you in, short bursts of text, and something new to look at on every screen. Use that craft, never anyone's words, name, logo or pictures without a free licence.

- **Reader:** a recent Nigerian Environmental Health Sciences graduate who wants real depth, told so clearly that a curious 12-year-old follows every line and doesn't want to stop.
- **Open with a moment, not a definition.** A scene, a mystery, a shocking true fact. Never start with "X is a...".
- **One idea at a time.** Each idea builds on the last. Before writing, list the 5 to 7 questions a curious child would ask, in the order they'd ask them. Those become the chapters.
- **End each chapter with a pull** into the next one: a question, a problem or a surprise.
- **Show it.** If something has parts, a size, an order or a place, draw it or show a photo instead of describing it.
- **Compare with everyday life:** football pitches, sachet water, danfo buses, a pot of rice. Use Nigerian and African examples where they honestly fit.
- **Words:** sentences of about 8 to 16 words. Paragraphs of 1 to 3 sentences. Talk to the reader as "you". Explain a technical word the first time, in bold, in the same sentence.
- **Depth:** explain how and why, not just what. For environment and health topics include who is exposed, how it spreads or harms, and prevention.
- **Not allowed:** filler, "In this lesson we will", lists of facts with no story, talking down to the reader.

## Accuracy
- Only well-established facts. Use round, widely cited numbers with "about". Never invent statistics, quotes, people, studies or events. A scene must be true, or clearly framed as "Imagine...".
- Medical facts follow mainstream WHO and CDC guidance. No medicine doses.
- Name one main trusted source, with its web address. Open the address and check that it works.

## Lesson file format

`lessons/NNNN.json`:

```
{ "id": "short-name", "number": 1, "subject": "...", "color": "#0e7490", "accent": "#ffd23f",
  "title": "short and gripping, about 60 characters at most", "intro": "one or two sentences that make you need to read on",
  "minutes": 8, "source": {"name": "...", "url": "https://..."}, "series": null or {"name": "...", "part": 1},
  "hero": {"src": "hero.jpg", "alt": "...", "credit": "Photographer", "creditUrl": "https://...", "licence": "CC BY 4.0"},
  "story": [ blocks ], "quiz": [ 10 to 12 questions ] }
```

`color` is dark enough for white text. `accent` is bright, and dark text must read well on it.

### Story blocks
| type | fields | use it for |
| --- | --- | --- |
| `chapter` | title | starts a new section. Make it a question or a hook |
| `text` | body (HTML: only p, ul, li, b) | 25 to 90 words at a time |
| `photo` | src, alt, caption, credit, creditUrl, licence | real places, people, things |
| `art` | src (.svg), alt, caption | diagrams and illustrations you draw |
| `big` | text | one striking sentence |
| `number` | value, label | one number worth remembering |
| `fact` | title, body (HTML) | "did you know" |
| `steps` | items: title, body, optional src (.svg) and alt | how something happens, in order |
| `timeline` | items: when, what | history |
| `compare` | title, items: label, value (a number), display | sizes side by side |
| `myth` | myth, truth | a common wrong belief |
| `guess` | question, options (2 to 4), answer (counts from 0), reveal | make the reader think before telling them |
| `recap` | items (exactly 4) | always the last block |

### What every lesson needs
- 5 to 8 chapters, and 900 to 1,600 words in the story
- at least 4 photos, counting the hero, and at least 4 SVG illustrations, counting those inside steps
- at least 2 `guess` blocks, and at least 6 different block types
- never two `text` blocks in a row
- `quiz`: 10 to 12 items, described below

### The quiz: questions that make you think
- 10 to 12 items, each with `question`, `options` (3), `answer` (counts from 0, vary it) and `explanation`.
- They cover every chapter, in story order, and stick to what matters. No trivia about exact dates or small numbers.
- **At least 7 must need thinking, not memory:** why did this happen, what would have happened if, what would you do in their place, which choice was wiser and why, what does this remind you of, how would you use this in Lagos today. The other questions check the key facts.
- For history, ask about decisions, motives and consequences: why someone took the risk, what they missed, what changed because of it.
- All 3 options must sound reasonable, with one clearly best from what the lesson taught. Never ask for an opinion and mark it wrong.
- The explanation adds a new thought in 1 or 2 sentences. It doesn't just repeat the answer.
- A question, its options and any explanation in the same quiz must stay under 800 characters together, because they go out on WhatsApp.

### Pictures
They live in `lessons/media/NNNN/`.
- **Photos:** only from Wikimedia Commons, NASA, or the CDC's public domain images. Licence must be public domain, CC0, CC BY or CC BY-SA. Read the licence and author from the file's own page and copy them exactly. Download a version about 1,200 pixels wide, saved as .jpg, under 400 KB. Look at every photo before using it: it must be clear, relevant, and fit the caption. No gore, no suffering patients who can be recognised, nothing upsetting.
- **SVG illustrations:** flat, bold and friendly, with a full coloured background that fills the frame, 3 to 5 strong colours, thick shapes and simple faces or characters where they help. `viewBox="0 0 800 560"`. Labels are at least 30 units tall, few, and never overlap or touch the edges. Draw things people recognise, not boxes with words in them. No scripts, no links, no outside fonts (use `font-family="Arial, sans-serif"`).
- No AI-made images.
- `alt` says what is in the picture. A caption adds something the text doesn't say.
