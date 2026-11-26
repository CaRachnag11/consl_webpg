I've created the generic skill in landing-page-blueprint/, but it's untested. Once I'd written it, every shell command failed because the sandbox blocks local network access, and you chose to stop there. Before using it on a real project, run npm run lint and npm run build once on a scratch copy. Your current site files were not changed.

What makes it work for any design

Look: the page's colours, fonts, sizes and corner shapes all come from about 40 named settings in one file, tokens.css. Adopting a new DESIGN.md mostly means filling in those values. Anything those settings can't express goes in a small "Design overrides" block at the end of app.css.
Layout: content.js is now a list of sections, each with a type field picking one of 11 general layouts: hero, features, text, timeline, cards, stats, tags, quote, faq, call-to-action and contact. The page shows them in list order. A section with nav: 'Label' also appears in the header menu, and tone switches its background between default, alt and dark. Reordering, adding or removing sections needs no code changes.
Content in plain language: you can edit content.js by hand or write a CONTENT.md in plain language. Headings look like ## Work (cards, menu: Work) and links like Label -> href; the agent converts it into content.js. CONTENT.example.md shows the full format.
How it saves tokens

scaffold.mjs copies all the component, style and support files in one command. It replaces App.jsx and main.jsx only if they're still the Vite starter versions, and never overwrites your content.js. --clean deletes the unused starter files, and --with-content-md adds a CONTENT.md template.
SKILL.md tells the agent to:

skip the four large skills;
not read other repositories;
not write a design plan;
read only the DESIGN.md parts it needs, starting from the headings.
Its seven steps run from copying the templates through to lint and build.

Still to do

Copy the skill to .claude/skills/ if you build with Claude Code. I only created it under .agents/skills/.
Edit AGENTS.md so the agent stops loading every skill. Replace "Apply every skill under the installed skills directory" with: "Apply brix, folder-structure, node-layout, solid, security and landing-page-blueprint. Others only on request."
Test the skill by running node .agents/skills/landing-page-blueprint/scaffold.mjs --clean in a fresh Vite project, then npm run lint and npm run build.
The example content uses a fictional person (Jane Doe) and a placeholder image, so a fresh build has no broken images