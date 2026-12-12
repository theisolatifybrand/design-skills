# Choreography

Choreography organizes multiple moving elements so their relationships remain clear. One entrance per container can be a useful simplification, but more movement is appropriate when each element has a purpose and the result stays understandable.

## Identify the roles

Before specifying a multi-element sequence, identify what leads attention, what supports it, what carries information, and what should remain still. Any element—including decoration—may need to move or remain static depending on the effect. Avoid assigning roles by default when the hierarchy is already clear.

## Coordinate elements

Common approaches include moving a whole container, staggering its children, moving only the lead element, or combining parent and child movement. Parent and child animation can feel redundant; compare what best communicates the composition. Cut unnecessary movement before tuning it.

Coordinate timing according to meaning:

| Relationship | Possible treatment |
|---|---|
| Together | Elements that form one unit enter together |
| Overlap | Related elements begin at slightly different times |
| Sequence | Order carries information, such as steps or narrative |
| Carry | A parent moves while its contents remain in place |

A stagger can establish hierarchy or reveal order; it can also make common content slower to access. Choose the delay and total sequence for the content and task. Long lists should not be made to wait through an extended entrance.

## Timeline contract

For complex choreography, a short contract can coordinate design and implementation. Small transitions may need only a sentence.

```text
SEQUENCE   <name and purpose>
LEAD       <element and change>
SUPPORT    <related elements, if needed>
STATIC     <elements that remain still, if relevant>
TIMING     <durations, delays, and sequencing appropriate to this interaction>
EXIT       <what changes when leaving or reversing>
REDUCED    <the calmer or stable treatment>
```

If the sequence feels slow, distracting, or hard to understand, remove or overlap beats before compressing all motion to an unreadable speed.

## Exits and state

Exits may be shorter or simpler than entrances, but the appropriate timing depends on the transition and task. Direction can reinforce a spatial relationship when it remains consistent. Decide whether content retains its layout space during exit based on what the following content should do.

A closing overlay should stop blocking the page when its interaction is no longer active. Keep application correctness tied to application state, not solely to an animation event or timeout. Event callbacks may support visual coordination, but handle cancellation, interruption, and disabled motion so state remains valid.

## Patterns to consider

- **Crossfade:** useful for replacing related content; check for flashes, contrast, and whether a blur is necessary.
- **Clip reveal:** can expose a meaningful object or text; choose duration and direction for the content.
- **Own-size travel:** percentage translations can scale with an element's size; use a measured distance when that is more appropriate.
- **Entry state:** CSS `@starting-style` or a mounted-state pattern can help create an entrance; check browser and library support.
- **Scroll reveal:** reveal meaningful content selectively; repeated reveals can become noisy.
- **Resize transition:** a transition can communicate an intentional layout change; test actual content and interruption.
- **Attention cue:** if repeated movement is used, make it limited and stoppable; a static alternative may be better.

These are possibilities, not a required set of recipes. Use established component or library behavior when it fits.

## Check

1. Is the hierarchy or relationship between moving elements understandable?
2. Are parent and child movements coordinated rather than accidentally redundant?
3. Does timing or sequencing communicate meaning without delaying common tasks?
4. Can users interrupt, reverse, or leave the sequence without stale state?
5. Does the reduced-motion or static path preserve useful information and control?
6. Were timing and visual effect evaluated in the actual interface?
