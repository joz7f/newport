# Pulse dashboard

A responsive, interactive implementation of the supplied **Organization Overview** and **Project Management** desktop screens.

## Run it

Open `index.html` in a modern browser. The page is static and has no build step. Google Fonts are requested for Sora and DM Sans; if unavailable, the browser falls back to sans-serif fonts.

## Interactions

- Use the left navigation to switch between the two dashboard screens. On narrow screens, navigation moves to the bottom edge.
- Search the project portfolio and filter by department or status.
- Choose **Create Project** to add a project row to the portfolio.
- Chat, notification, profile and milestone controls show their current lightweight prototype states.
- Charts, progress bars, page transitions and cards have motion; reduced-motion preferences are respected.

## Design tokens

The four supplied token JSON files are preserved in `tokens/`. `tokens/brand.css` maps the Figma brand palette and typography names into CSS custom properties. Desktop and mobile typography values are included there; the responsive UI scales between the supplied typography modes.

The implementation uses the screenshots and token exports supplied in chat. The Figma MCP design-context call was rate limited, so layer-specific assets, component mappings and any hidden responsive constraints could not be inspected directly.
