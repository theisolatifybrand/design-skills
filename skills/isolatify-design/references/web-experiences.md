# Multi-route and interactive web experiences

Use this reference when the work has multiple routes, meaningful interface state, or both. Keep decisions proportional: a static campaign page does not need an application state model, and a small control does not need a navigation blueprint.

## 1. Map routes to user jobs

Before composing, list the requested routes and their distinct jobs. A compact route table is enough for a small product:

| Route | User arrives to | Main content | Next useful action |
|---|---|---|---|
| `/` | Understand the product | Promise, proof, overview | Explore or start |
| `/docs` | Find an answer | Stable reference, navigation | Read a section or source |
| `/guide` | Choose what to do | Task-oriented paths | Start the relevant flow |
| `/changelog` | Learn what changed | Dated release history | Inspect a source change |

These are examples, not a page template. Keep the route names, information architecture, and footer/navigation proportional to the product. Avoid forcing every page through a marketing hero.

For each route, record:

- its unique purpose and primary heading;
- shared shell elements and page-specific content;
- meaningful links into and out of the route;
- direct-load, refresh, back/forward, and unknown-route behavior;
- page-specific metadata when the framework supports it.

Use real route links for navigation. Expose the current page with a visible treatment and the platform-appropriate current-page semantics. Keep the main content landmark, headings, and skip target coherent as the route changes. Preserve useful anchor links to long documentation sections.

## 2. Specify interactions before adding them

For each proposed interaction, write a small contract:

```text
Trigger      <pointer, keyboard, touch, URL, or system event>
State        <what changes, and who owns it>
Feedback     <what confirms the action>
Keyboard     <focus order and relevant keys>
Recovery     <empty, error, cancel, close, or undo path where applicable>
Reduced      <stable, understandable result when non-essential motion is reduced>
URL          <whether the state should be shareable or survive reload>
```

Choose a control because it helps the task, not because a static page seems insufficiently interactive. Search should describe what it matches; filtering should expose the selected filter and a useful no-results state; tabs should identify the selected tab and its panel; disclosures should work without pointer input. Use a checkbox, button, link, tab, disclosure, or combobox whose semantics match the behavior. Keep keyboard actions consistent with the chosen pattern and do not use clickable generic containers when a native control fits.

Keep state in the URL when people reasonably expect to share, refresh, or revisit it. Otherwise, local component state may be simpler. Do not move state to the URL just to make the implementation feel sophisticated.

## 3. Share structure, not generic content

A shared shell is useful for consistent navigation, focus behavior, typography, and responsive structure. It should not make each route's content interchangeable. Establish a design system once and let each page's role determine its density, rhythm, and components. On a Next.js App Router project, retain Server Components for static page content and keep client state or browser APIs within small Client Components. Follow the framework's current local documentation; do not assume conventions from another Next.js release.

## 4. Use component catalogs and services honestly

When a user names a component catalog or integration (for example, 21st.dev), check whether the requested connection is actually available. Inspect the specific component, source or demo, license, dependency list, responsive behavior, keyboard and assistive-technology behavior, and how it relates to the existing design system. Add a dependency only when it brings useful behavior that is proportionate to its cost.

If a component's source installation requires an account, key, or connected MCP and that access is unavailable, say so. A public catalog can still inform a clearly adapted interaction, but that is not the same as installing its component or collaborating through its MCP. Do not claim access, attribution, testing, or installation that did not happen. Do not send a credential in a prompt or add one to source control.

## 5. Verify the route and interaction graph

For the changed scope, follow the main path on its actual routes:

- Load each route directly and follow its primary link; verify the active navigation and destination.
- Use back/forward and a section deep link where those behaviors matter.
- Operate interactive controls by keyboard and pointer; inspect selected, empty, and error states when reachable.
- Check the narrow and wide layout, including a breakpoint transition that changes interaction or navigation.
- Reduce motion in the operating system or test environment and verify content and controls remain available.
- Inspect runtime errors and broken local or external links within the scope.

A production build confirms compilation and route generation, not visual quality, keyboard behavior, or full accessibility. Report the methods actually used and mark missing evidence as not verified.

## Check

1. Does each route have a distinct job and a meaningful direct link?
2. Do controls communicate their state and support the relevant input methods?
3. Is any state shareable or reload-persistent only when useful?
4. Is a shared component adapted to the product, license, and existing conventions?
5. Were routes and interactions inspected in proportion to the change, with gaps stated?
