# Visual comparison

The supplied reference and the [1672 × 941 Chromium screenshot](screenshots/desktop-reference-size.png) were compared at the same viewport size. The screenshot uses a fixed shader time. The browser renders every section as live HTML, CSS or WebGL.

| Region | Comparison |
| --- | --- |
| Header | Both start around y6 and end around y61. The rebuilt floating header is about 3px wider on each side. It shows the active Home pill and Hire Me button. Blog is hidden until approved writing is available. |
| Hero | The built introduction is about 8px farther left. The white and mint headline retains the two requested lines. The CTA buttons end at roughly the same vertical position. |
| Wave | The renderer places the main peak near x1035/y123 vs. roughly x1080/y95 in the reference. The configurable shader creates a wider valley and softer falloff. The reference has a stronger cyan ridge glow. Snapshot mode fixes the shader clock. |
| Capabilities | Three panels run from y84 to y349. The reference uses numeric placeholders and stronger edge light. The implementation uses verified qualitative values. |
| Technology strip | The row is at about y374–433 in both. REST APIs fills the unverified Docker slot. Line icons retain the same left-of-label layout. |
| Projects | Cards start near y482 vs. y483 in the reference. Longer factual text increases the rendered card height by about 8px. Linework SVGs replace sample illustrations and show the actual project categories. |
| Experience and footer | The experience strip begins around y730 vs. y721 and the footer around y878 vs. y871. Both retain horizontal dividers and the same rounded panel arrangement. The footer contains only verified social links. |

Iterations corrected the renderer incorrectly switching to fallback, overly tall statistics, weak heading hierarchy, the technology row offset, the peak's horizontal position, and an overlapping pause control. Tablet and mobile captures use the reduced-motion rendering.

## Screenshots

- [Reference size](screenshots/desktop-reference-size.png), [Full HD](screenshots/desktop-full-hd.png), [laptop](screenshots/laptop.png), [tablet](screenshots/tablet.png), [mobile](screenshots/mobile.png)
- [About](screenshots/about.png), [projects](screenshots/projects.png), [case study](screenshots/project-case-study.png), [skills](screenshots/skills.png), [experience](screenshots/experience.png), [contact](screenshots/contact.png)
