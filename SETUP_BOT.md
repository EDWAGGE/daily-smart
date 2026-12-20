# Switching the bot on

The bot's code is finished. These steps give it a home and a WhatsApp number. **You** means only you can do it. **Claude** means ask Claude Code to do it.

Never paste a token or secret into a chat, a file or GitHub. You type each one into the terminal yourself, when it asks.

## 1. Put the app online
- **Claude:** publish the project on GitHub Pages, so the link in the 8 AM message opens on your phone.

## 2. Cloudflare (the bot's home)
1. **You:** create a free account at https://dash.cloudflare.com/sign-up. Stay on the Free plan.
2. **You:** in a terminal in the `worker` folder, run `npx wrangler login` and approve it in the browser.
3. **Claude:** create the storage, upload the bot and give you its web address.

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
1. **You:** in Meta's WhatsApp settings, set the webhook address to the bot's address followed by `/webhook`, enter the same VERIFY_TOKEN, and subscribe to `messages`.
2. **Claude:** put the start date, the test number and the bot's address into `config.json` and publish it.
3. **You:** send "hi" to the test number from your phone. The bot should answer within a few seconds.

## What to expect
- Open the app from the link in the bot's message. That link is private to you: it's what lets "I'm done" in the app send your quiz straight to WhatsApp. Don't share it.
- The bot can message you free for 24 hours after your last message to it. About an hour before that runs out, it asks you to tap a button.
- If you miss that, it goes quiet until you message it. It never sends paid messages.
- It stops at 900 messages in a month, below the free allowance of 1,000. Check Meta's current pricing page when you sign up.
- Messages can arrive a few minutes after the hour.
