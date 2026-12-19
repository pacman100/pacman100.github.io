# Local portfolio review

The site uses Hugo Extended 0.125.4 and the existing Stack v3.26.0 Go module. Site layouts override the theme presentation and keep the existing Markdown bundles, RSS, search JSON and permalinks. No changes to the Pages workflow are required for the layouts.

With the AI-Avatar checkout beside this repo, run:

    python3 scripts/preview.py --hugo /private/tmp/sourab-tools/hugo

The temporary binary path is specific to this review. If Hugo is on PATH omit the flag. Use Python 3.10+ and Go. Use --avatar to select another checkout and --port to change 8743. The build runs from a temporary directory, including working edits to tracked posts but excluding untracked posts. Restart the script to rebuild after edits. A normal Hugo build in the working tree will include any unfinished content unless marked as draft.

The combined preview copies the avatar web files into /AI-Avatar/ only in generated output. The site and avatar remain separate projects. For a future release the matching avatar version must be served under that exact same-origin path. Test both projects together first. The website never sends a chat message for the visitor. Project links use approved topic keys in the avatar's constants.js. The iframe loads only on demand. Closing and reopening the panel on the same page keeps the conversation. Navigating to a different page starts fresh.

Check the homepage, dark mode, /archives/, /search/?keyword=registration, /links/, /p/bbmp-ekhata/, and /p/sourab-mangrulkar/#&gid=1&pid=6. From Selected work, open each prompt and verify the draft before sending. A first model load may download about 1.5 GB.

## Writing

The Writing archive and search read original external URLs, month, title and publisher from `data/writing.json`. This list matches the dated Blog Posts section of https://github.com/pacman100. Keep entries in profile order within each month. Only include the article URL, not secondary attribution links. Local posts still come from Hugo content bundles.

Writing thumbnails live in `static/portfolio/writing/`. Each entry in `data/writing.json` records its original image URL in `source`. Omit `image` to use the document icon.

The footer credits [Hugo](https://gohugo.io/) and preserves the linked attribution requested in [Stack v3.26.0](https://github.com/CaiJimmy/hugo-theme-stack/tree/v3.26.0#copyright). The starter's MIT notice remains in LICENSE. Stack is a separate [GPL-3.0-only module](https://github.com/CaiJimmy/hugo-theme-stack/blob/v3.26.0/LICENSE).
