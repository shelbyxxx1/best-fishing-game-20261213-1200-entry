# EMBER TIDE — The Day Ledger
[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/shelbyxxx1/best-fishing-game-20261213-1200-entry/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/shelbyxxx1/best-fishing-game-20261213-1200-entry/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

An original, illustrated harbor fishing game about reading the water and bringing home a story. Chase eight distinct species across four shores, give line through telegraphed surges, and turn your catch into a day ledger and better gear. A four-minute dawn-to-dusk day changes the light, the feeding fish, and what the tide is worth.

## How to play
- Move the mouse to aim; hold mouse or Space to charge, then release to cast.
- Wait for the bobber to plunge and the **!** bite signal, then click or press Space to hook. Small dips are only nibbles.
- Hold mouse or Space to reel in calm water; release during **SURGE**. Lean opposite the run with A/D or the arrow keys. Red tension snaps your line.
- Choose shores with 1–4 or the tabs, and bait with the sidebar buttons, between casts. Meet a day goal to unlock Bell Deep; upgrade your rod to reach it.
- B opens the shop; G opens the species guide; H opens help; P/Esc pauses; M toggles synthesized audio.
- Land catches to count them, earn coins, and record weights. Next Day keeps coins, gear, and species records in memory; refreshing starts a new campaign.
- The reproducible `?scene=fight`, `?scene=title`, `?scene=ledger`, and `?scene=cast` views use real game state. The first input resumes play.

## Run it
Serve the static game with `python3 -m http.server 8124 --directory game`, then open `http://localhost:8124/index.html` in desktop Chrome. No downloads, dependencies, or network resources are used by the game.

Build the deterministic entry with `MAKEFUN_OUTPUT_DIR=out node main.ts`. Without the environment variable, the output defaults to `/output`; the output directory itself is never removed or replaced. The program uses the Node standard library and the unchanged make.fun dossier library.
