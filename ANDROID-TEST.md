# Physical Android validation for the Phase 3 development build

Use a dedicated browser profile with synthetic study records. Keep the live site and personal progress untouched. This protocol has not yet been run on a physical device.

## Private test setup

Check out the recorded phase3-curriculum commit on a development machine with Python, Chrome and Android platform tools. Connect the itel A06 over USB, enable USB debugging for this test and approve only the trusted computer. Run the following in the checkout. The server binds only to the computer's loopback interface.

```sh
git rev-parse HEAD
node scripts/cache-manifest.cjs --check
adb reverse tcp:8765 tcp:8765
python3 -m http.server 8765 --bind 127.0.0.1
```

Open http://localhost:8765/ in Android Chrome. This local origin supports service workers. Install the PWA and wait for offline readiness. Use the same port throughout. Stop the server, unplug USB and enable airplane mode before testing offline. Airplane mode alone cannot exclude a USB connection.

## Record observed results

Record build SHA, device model, Android version, Chrome version, free storage, RAM, network state and battery saver state. Record each observation as pass, fail or untested. Attach a screen recording and exact reproduction steps for failures. Use a clean profile for the first launch only.

| Check | Required observation |
| --- | --- |
| Install and relaunch | Correct icon and standalone launch. Record online install time and five cold offline times to the first responsive tab. |
| Touch and layout | Traverse every tab in both directions by tap and swipe. Long vertical scrolling and calculator input must not accidentally change tabs. Check portrait and landscape. |
| Study | Open each subject, a worked example, a diagram and a long passage offline. Inspect symbols, answer wrapping and graph labels. |
| Practice | Complete the 20-question English activity and the grouped 5+10 round. Every prompt retains its passage and each cloze gap is highlighted in sequence. |
| CBT | Run each pool. Confirm 60 English and 40 each in Mathematics, Physics and Chemistry. Answer, flag, revisit and change choices. Verify an unchanged deadline and preserved picks after screen lock and forced process termination. |
| Scoring | Submit a recorded sample with known correct, incorrect and blank answers. Compare per-subject results and overall simulation with the recorded choices. Verify a single saved result after reopening. |
| Storage | Round-trip a backup containing goals, progress, flags and an active test. A malformed import must leave all records intact. |
| Update | In a separate test profile install 0a06fcd, save the coal and concord selections where available, then serve the new checkout on the same origin. Interrupt an update, confirm the old build still starts, reconnect and complete it. Check stored choice IDs, deadline and progress again offline. |
| Resource pressure | Record Chrome memory and observed tap delays before and after a full paper. Switch to other apps then return. Record any blank view, lost selection, repeated reload or crash. |

Compare latency and memory with the original build on the same device under equivalent conditions. Do not infer device performance from desktop emulation. After testing, stop the local server, remove the temporary port mapping with `adb reverse --remove tcp:8765` and restore the prior USB debugging setting.

Any lost data, offline startup failure, unresponsive control or scoring discrepancy blocks release. Year-specific syllabus confirmation, assessment depth and academic moderation are separate gates.
