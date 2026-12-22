# Switching the bot on

The bot's code is finished. These steps give it a home and a WhatsApp number. **You** means only you can do it. **Claude** means ask Claude Code to do it.

Never paste a token or secret into a chat, a file or GitHub. You type each one into the terminal yourself, when it asks.

## 1. Put the app online: done
https://edwagge.github.io/daily-smart/

## 2. Cloudflare (the bot's home): done
The bot lives at https://daily-smart-bot.edwagge-studio.workers.dev and checks the time every 15 minutes. It stays silent until steps 3 to 5 are finished.

## 3. Meta (the WhatsApp number)
1. **You:** create a developer account at https://developers.facebook.com, then create an app and add WhatsApp to it. Meta gives you a free test number.
2. **You:** add your own WhatsApp number as a test recipient and enter the code Meta sends you.
3. **You:** make a long-lasting access token (Meta calls this a System User token) with the permissions `whatsapp_business_messaging` and `whatsapp_business_management`. The token shown on the first WhatsApp setup page is only temporary, so the bot would stop working when it runs out.

## 4. Give the bot its secrets
**You:** in the `worker` folder, run each command and type the value when asked.

| Command | What to enter |
| --- | --- |
| `npx wrangler secret put ACCESS_TOKEN` | the long-lasting token from step 3 |
| `npx wrangler secret put PHONE_NUMBER_ID` | the test number's ID, from Meta's WhatsApp page (an ID, not the phone number) |
| `npx wrangler secret put APP_SECRET` | the app secret, from your Meta app's basic settings |
| `npx wrangler secret put MY_NUMBER` | your WhatsApp number with country code, digits only: 234 and then your number without the first 0 |
| `npx wrangler secret put VERIFY_TOKEN` | any long random phrase you make up |

## 5. Connect the two
1. **You:** in Meta's WhatsApp settings, set the webhook address to `https://daily-smart-bot.edwagge-studio.workers.dev/webhook`, enter the same VERIFY_TOKEN, and subscribe to `messages`.
2. **Claude:** put the start date, the test number and the bot's address into `config.json` and publish it.
3. **You:** send "hi" to the test number from your phone. The bot should answer within a few seconds.

## What to expect
- "I'm done" in the app sends your quiz to WhatsApp from any phone or computer, even one without WhatsApp. Without the link below it works for today's lesson only, once a day.
- Open the app from the link in the bot's message to keep your scores and highlights on every device. That link is private to you. Don't share it.
- The bot can message you free for 24 hours after your last message to it. About an hour before that runs out, it asks you to tap a button.
- If you miss that, it goes quiet until you message it. It never sends paid messages.
- It stops at 900 messages in a month, below the free allowance of 1,000. Check Meta's current pricing page when you sign up.
- Messages can arrive a few minutes after the hour.
