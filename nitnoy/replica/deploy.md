# Deploy: Nitnoy

## Preflight (2026-10-23)

| check | result |
| --- | --- |
| e2e click-through (`node e2e/nitnoy.e2e.cjs`) | pass, 0 console errors |
| parity (`parity.py replica/features.csv`) | 100 on counted rows, 14/14 must-haves |
| rebrand sweep (`sweep.py nitnoy --config replica/brand.json`) | clean |
| store listing | not applicable, no store release |
| open S1 / S2 bugs | none |
| production build | none needed, one static file |

## Where it is live

- claude.ai Artifact: https://claude.ai/artifact/9HisopXZHqSBEo7TkpB2mZ
  Known limit: the artifact frame refuses the microphone, so speaking steps use listen-and-repeat there.
- Netlify project `nitnoy-thai` created on 2026-10-24 (https://app.netlify.com/projects/nitnoy-thai, team kevincarre1994). Deployed on Kevin's go the same day (deploy 6adcc61e35ad5f1b630cc52f), team-login protection removed. Live: https://nitnoy-thai.netlify.app. Checked after deploy: index, manifest, service worker and icons answer 200, the service worker activates, a lesson opens, no console errors. To redeploy after a change: from `nitnoy/`, `npx netlify deploy --prod --dir .` (site nitnoy-thai), or drag the folder onto the Deploys page.
- The app is installable (manifest, icons, service worker): Safari Share > Add to Home Screen on iPhone, Chrome menu > Install app on Android. Progress stays on the phone; the Me screen has a backup code to copy and paste on another phone.

## v2 release (2026-12-16)

| check | result |
| --- | --- |
| content (`python3 tools/check_content.py`) | 18 topics, 89 lessons, 534 items, 0 errors, 0 warnings |
| e2e (`node e2e/nitnoy.e2e.cjs`) | 76 passed, 0 failed |
| stress (`node e2e/stress.cjs`) | 3204 steps at 360 px, 18/18 conversations, 0 problems |

- Netlify deploy `6b224130d226554e9bc33686` on site `nitnoy-thai`. Checked live after deploy: index, service worker (cache `nitnoy-v3`), manifest and icons answer 200, 534 items and 89 lessons loaded, service worker active, a lesson opens, no page errors.
- Artifact republished with the same `index.html` (version `1797406999-93fa`).
- Not tested here: the real Thai voice and real microphone recognition on a phone. The test browser has neither, so both run against mocks. Check on the phone with Settings > Test the voice and one speaking step.

## Not done on purpose

No domain bought, no store listing, no account system. Kevin says go before any of that.
