# Posting guide: 8 Reels in 8 days

Everything in a code block is ready to copy. The first-person lines are written for you; change them to how you would say it.

## Before day 1

- **Link.** Instagram captions are not clickable, so every caption says "link in bio". Put `[APP_STORE_LINK]` in your bio and on the Story link stickers. The app's page is `https://apps.apple.com/app/id6801325939` (from `app.json`). Better: make a campaign link in App Store Connect (App Analytics > Campaigns), so installs from Reels are counted.
- **Name.** The end card shows the app as it is on the App Store, "Sip: Calm Water Reminder & Log", so people can find it by searching.

## Every time you post

1. Upload the MP4 as it is. In Instagram's settings, turn on "Upload at highest quality" under Media quality.
2. Cover: pick the first frame. The whole hook is on it.
3. Sound: the taps and drops are already in the video. To ride a trending song, add it and turn it down until you can still hear the taps.
4. Hashtags: five, no more. Instagram has reportedly capped posts at five since December 2025.
5. Post, pin the comment, then share it to your Story with the Story text.
6. Answer every comment in the first hour.

## Schedule

Start with 7:30 PM India time (India is one of your top download countries), then move to whatever hour Insights shows your followers are online.

| Day | Reel | Why here |
| --- | --- | --- |
| 1 | `02-en-hydration-check` | Easiest to comment on |
| 2 | `01-en-vs-other-apps` | Explains the app. Pin it to your profile |
| 3 | `07-hi-hydration-check` | Same idea, Hindi audience |
| 4 | `04-en-weight-calculator` | People pause it and save it |
| 5 | `03-en-lockscreen-quicklog` | Shows the best feature |
| 6 | `08-hi-weight-calculator` | Calculator for the Hindi audience |
| 7 | `05-en-dark-streak-loop` | Loops, easy weekend watch |
| 8 | `06-en-sleep-no-nag` | Post it late, around 10 PM |

After day 8, see which one got the most saves and shares, and make more of that format: `node scripts/reels/render.mjs --format=... --locale=... --theme=...`

---

## Day 1: `02-en-hydration-check.mp4`

Caption:
```
Be honest. How many glasses so far today? 👇

Coffee doesn't count in this comment section.

One tap = one glass. That's the whole app 💧 Link in bio.

#hydrationcheck #drinkmorewater #waterreminder #habittracker #hydration
```
Pinned comment:
```
I'll start: 3 glasses. Your turn 👇
```
Story (poll sticker):
```
Glasses of water so far?
0-2 / 3-5 / 6+
```

## Day 2: `01-en-vs-other-apps.mp4`

Caption:
```
I wanted one thing: a nudge to drink water.
Not an account. Not a quiz. Not a ping at 2 AM.

So I built Sip, and it does less on purpose:
✓ No account, and your drinks stay on your phone
✓ Goes quiet the moment you hit your goal
✓ Never pings while you sleep

Link in bio 💧

#indiedev #buildinpublic #iosapp #waterreminder #hydration
```
Pinned comment:
```
What's the most annoying thing an app has ever asked you before letting you in? 😅
```
Story (link sticker):
```
I got tired of water apps that nag. So I made a quiet one.
Link: Get Sip
```

## Day 3: `07-hi-hydration-check.mp4`

Caption:
```
सच सच बताना, आज कितने गिलास हुए? 👀

चाय नहीं गिनी जाएगी 😄

एक टैप = एक गिलास। बस इतना ही। लिंक बायो में 💧

#पानी #पानीपियो #waterreminder #hindireels #hydration
```
Pinned comment:
```
मेरे अब तक 3 गिलास। तुम्हारे? 👇
```
Story (poll sticker):
```
आज कितने गिलास पिए?
0-2 / 3-5 / 6+
```

## Day 4: `04-en-weight-calculator.mp4`

Caption:
```
"8 glasses" is the same for everyone. You're not.

The app's suggestion: weight (kg) × 32 ml
+ 350 ml if you're moderately active
+ 700 ml if you're active
(rounded to 50 ml, kept between 1.5 and 4 litres)

Pause on your weight, then comment your number 💧

A general suggestion based on weight and activity, not medical advice.

#hydration #drinkwater #dailyhabits #habittracker #waterintake
```
Pinned comment:
```
Not on the chart? Weight in kg × 32, plus 350 (moderate) or 700 (active). Comment the ml, no need to post your weight 😄
```
Story (question sticker):
```
What number did you get?
```

## Day 5: `03-en-lockscreen-quicklog.mp4`

Caption:
```
The best part of my app is not opening it.

Reminder comes in → hold it → "Log 250 ml" → done.
Busy? "Not now" keeps it quiet for an hour.

Link in bio 💧

#iphonetips #iosapp #habittracker #waterreminder #productivity
```
Pinned comment:
```
Did you know you can press and hold a notification to get its buttons? 👀
```
Story (poll sticker):
```
Do you use the buttons on notifications?
All the time / The what?
```

## Day 6: `08-hi-weight-calculator.mp4`

Caption:
```
सबके लिए 8 गिलास? हर किसी का वज़न एक जैसा नहीं होता।

ऐप का सुझाव: वज़न (kg) × 32 ml
+ 350 ml, अगर थोड़े एक्टिव हो
+ 700 ml, अगर काफ़ी एक्टिव हो
(50 ml तक राउंड, 1.5 से 4 लीटर के बीच)

अपने वज़न पर रोको और अपना नंबर कमेंट करो 💧

यह वज़न और सक्रियता पर आधारित सामान्य सुझाव है, मेडिकल सलाह नहीं।

#पानी #hydration #dailyhabits #hindireels #waterintake
```
Pinned comment:
```
लिस्ट में आपका वज़न नहीं है? वज़न × 32, और एक्टिव हो तो +350 या +700। सिर्फ़ ml लिखो, वज़न बताना ज़रूरी नहीं 😄
```
Story (question sticker):
```
तुम्हारा नंबर कितना आया?
```

## Day 7: `05-en-dark-streak-loop.mp4`

Caption:
```
Watch the last glass go in. Then watch it again.

7 days, 7 green bars 🔥

#satisfying #asmr #habittracker #hydration #darkmode
```
Pinned comment:
```
What's your longest streak at anything? 🔥
```
Story (slider sticker, 💧):
```
How satisfying is that last glass?
```

## Day 8: `06-en-sleep-no-nag.mp4`

Caption:
```
Reminders should know when to stop.

Hit your goal? "Done for today."
Late at night? "Back tomorrow."

That's it. That's the feature 😴 Link in bio.

#waterreminder #digitalwellbeing #habittracker #indiedev #hydration
```
Pinned comment:
```
Which app sent you the most annoying notification this week? Name and shame 👇
```
Story (link sticker):
```
A water reminder that goes to bed when you do.
Link: Get Sip
```

---

## Keep it true

- No health claims in captions or replies: nothing about skin, headaches, weight, energy or toxins. If someone asks how much *they* should drink, say it is a general suggestion and their doctor knows better.
- No prices and no "free forever".
- Say "your drinks stay on your device", not "no data leaves your device": the app sends anonymous usage counts.
- Every end card says "No ads". If ads ever come back (they are paused in `docs/v2.0-plan.md`), take these Reels down or render new ones first.
