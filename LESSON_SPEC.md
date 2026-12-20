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

## The lesson-writing rules

- **Audience:** a recent Nigerian Environmental Health Sciences graduate who learns best from plain words, explained the way you’d explain it to a curious 12-year-old, but covering the topic in real depth.
- **Length:** usually 8 to 12 cards, 50 to 90 words each, about 6 to 10 minutes of reading a day. A topic too big for one day becomes a series over several days.
- **Card 1:** “The big idea”. **Last card:** “Remember this”, 4 short recap points.
- **Cards in between:** how it works, a story or history, why it matters, a Nigerian or African link where it honestly fits, and for environment and health topics, the environmental health angle (who is exposed, prevention).
- **Words:** short sentences, everyday words. Explain any technical word the first time and put it in bold.
- **Accuracy:** only well-established facts. Use round, widely cited numbers with “about”. Never invent statistics, quotes, studies or recent events. Medical facts follow mainstream WHO and CDC guidance. No medicine doses.
- **Source:** each lesson names one main trusted source, such as NASA, WHO, NCDC, NOAA, UNEP or a textbook, with its web address.
- **Quiz:** 3 questions, 3 options each, one right answer, plus one sentence explaining it. Vary which option is right.
- **Allowed formatting:** paragraphs, bullet lists and bold only.

## Lesson file format

Each lesson is one JSON file with: id, number, subject, title, minutes, source name, source web address, series name and part number if it belongs to a series, cards (8 to 12 pairs of heading and body), and quiz (3 items with question, options, the number of the right option, and the explanation). Claude Code should write a validator that checks every file against these rules and run it after every batch.

