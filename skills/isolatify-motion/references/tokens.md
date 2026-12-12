# Motion tokens

Use existing project tokens when available. Otherwise, define a small vocabulary if related motion needs consistency. Easing and duration values are starting points, not performance or accessibility guarantees; choose them for the task and test on the real interaction.

## Easing

```css
:root {
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-emphasized: cubic-bezier(0.2, 0, 0, 1);
  --ease-linear: linear;
}
```

Choose curves by observed behavior: ease out can help an element settle into place; ease in can help it leave; linear timing can suit continuous progress or rotation. A spring may fit direct manipulation. Built-in curves are valid when they work. Avoid inventing tokens for one-off motion that does not need a shared system.

## Duration

Short UI feedback often needs less time than a large spatial transition; transitions should not block input or delay task completion. Values around 100–250ms can be useful candidates for small interface changes, while larger or expressive movement may take longer. These are examples, not universal ranges. Test frequent actions separately from rare storytelling moments.

A small project may need only one or two durations. A larger system can name semantic roles such as `fast`, `standard`, and `deliberate`, then map components to them. Avoid a token for every individual control unless it helps maintain the system.

## Distance, scale, and stagger

Choose movement distance and scale based on hierarchy, component size, and spatial relationship. A slight offset or scale can help an entrance; no entrance is also valid. Avoid starting at zero scale unless the effect specifically intends to grow from nothing. Use stagger only when sequencing helps explain grouping or order, and keep the total delay proportionate to the task.

Blur, shadows, filters, and layout animation can add cost. Use them only when they support the effect, and profile expensive or continuously animated work on relevant devices. There is no universal maximum blur radius or stagger interval.

## Reduced motion

Provide a calmer experience when motion may cause discomfort or distraction. Depending on the effect, this may mean removing large spatial movement, parallax, looping, or scroll-linked movement; shortening transitions; or keeping a stable final state. Do not blindly collapse every duration to 1ms if that makes content flash or state changes harder to understand. Preserve essential state, controls, and feedback.

```css
@media (prefers-reduced-motion: reduce) {
  .ambient-loop {
    animation: none;
  }

  .large-transition {
    transition: none;
  }
}
```

This is an example only; reduce motion according to the interface and its function.

## Check

1. Do the project's tokens create useful consistency without constraining unique interactions?
2. Are curves, durations, distance, and sequencing appropriate to the task and input frequency?
3. Does motion preserve responsiveness and remain interruptible?
4. Are expensive effects measured when their cost is uncertain?
5. Does the reduced-motion path retain meaning, controls, and useful feedback?
6. Were values checked in the actual interface, rather than assumed from a table?
