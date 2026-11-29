---
name: nigeriastack-release-readback
description: Compile and verify the exact NigeriaStack manuscript and render the seven parent pages against a frozen serving-file receipt for GitHub, Drive and the owner preview.
---

# Verify the manuscript and seven parent pages

From the website repository, use Python 3 with lxml and Pandoc, and Node.js with the repository Playwright dependency and Chromium. Use the complete serving-file directory and receipt produced by the archive review build. Record the result from each command.

```sh
python3 .agents/skills/nigeriastack-release-readback/scripts/manuscript.py \
  --dist DIST --build-receipt RECEIPT --manuscript NigeriaStack-v2.6-Webcopy.md --write

python3 .agents/skills/nigeriastack-release-readback/scripts/manuscript.py \
  --dist DIST --build-receipt RECEIPT --manuscript NigeriaStack-v2.6-Webcopy.md

node .agents/skills/nigeriastack-release-readback/scripts/render-parents.mjs \
  --dist DIST --build-receipt RECEIPT --out NEW_ARTBOARD_DIRECTORY
```

Use the verify command again on the manuscript downloaded from each authorized destination. Preserve the receipt bytes and compare the deployed parent HTML and local assets against those same expected files. Record the actual Sites version separately from the manuscript version.

The 28 artboards show the complete parent pages at 320, 390, 768 and 1440 CSS pixels. Inspect visual findings and preserve failed renders for follow-up. Compare owner acceptance against the prepared release record. Keep owner decisions, browser verification and human observations grounded in their own evidence.
