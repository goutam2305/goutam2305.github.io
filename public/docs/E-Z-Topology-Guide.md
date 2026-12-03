# E-Z Topology — User guide

Release 0.23.0-preview.1 · 3 December 2026 · 3ds Max 2026

Maya support is planned. The current installer runs in 3ds Max 2026 on Windows.

## Getting started

### 1. Open the toolbar

In 3ds Max 2026, use Scripting → Run Script to open the downloaded .mzp. Choose Install / Repair, then restart Max. In Customize User Interface, add E-Z Topology from the GOUTAM Lab category to your toolbar. Launch it and right-click any tool to see its settings.

### 2. Pick a source mesh

Click Source, then click the mesh in the viewport. Only a mesh can be picked. A separate Editable Poly cage is created; the source is protected while you work. If a saved cage is picked, the existing cage is resumed. Picking a dense source needs one preparation pass.

### 3. Make your first quad

Choose Draw. Click four corners on the source. The fourth click creates a quad automatically. Add two more corners to continue. To work on another side, click that border edge first and place its two new corners.

### 4. Finish or resume

Finish ends editing and keeps the source assignment and completed geometry. The Source menu offers Resume editing, Resume selected cage, New cage, Frame mesh and Clear source. Clear source releases the assignment; it does not delete your scene meshes.

Strips and paired rails create geometry automatically. A green patch is a preview: Enter confirms it.

## Viewport feedback

| Control | What it does |
| --- | --- |
| Cyan geometry | Completed cage geometry that you can select, move and extend. |
| Gold edges | Persistent target-edge selection. It carries into the next compatible tool, with its unique edge count shown on the model. |
| Orange curves and dots | Editable construction guides. Selecting a guide returns to guide-driven editing. |
| Green quads | A patch preview. Inspect it, then press Enter to confirm or Esc to discard. |
| Purple rings | Pinned or protected cage vertices. Brush operations respect this protection. |

## Draw

Place quads, move components and extend existing borders.

[View the recorded example](https://goutam2305.github.io/#/docs/ez-topology?section=draw)

Four clicks create the first quad. Further faces reuse the active border.

### How to use it

1. Choose Draw and click four corners on the source surface. You do not need Ctrl for normal quad placement.
2. Continue with two new corner clicks per quad. Click close to an eligible existing cage vertex to reuse it when Auto-weld is enabled.
3. To continue on a different side, click the border edge on that side, then place its two new corners. You do not have to keep following the last face.
4. Drag a cage vertex, edge or face to move it on the source. Tab + left-drag extends one border edge; Tab + middle-drag extends a regular boundary run or ring.
5. Shift-drag temporarily relaxes. Ctrl-hover and click inserts a loop; Ctrl + middle-click places it at the center.

### Settings and controls

| Control | What it does |
| --- | --- |
| Auto-weld / Snap radius | Surface / Display controls whether nearby eligible cage vertices are reused. Snap radius is measured in viewport pixels (3–80). |
| Cage visibility | Face opacity, mesh color, point size and edge width are shared display options. |

### Keep in mind

Delete or Backspace deletes the hovered component; X + left-drag erases exact components. Ctrl + Shift + left-drag starting inside a face marks crossed faces, then deletes them together on release.

Esc during an edit cancels that edit. Esc while idle finishes the editing session. Use the on-model highlight to check which component a gesture will affect.

## Select

Choose the edges that the next tool should use.

[View the recorded example](https://goutam2305.github.io/#/docs/ez-topology?section=select)

Gold selected edges persist when you switch tools.

### How to use it

1. Choose Select and click the middle of a target edge. This replaces the old selection.
2. Shift-click another edge to add it; Shift-click a selected edge to remove it.
3. Double-click a boundary edge to select its continuous run. Sharp corners stop the run. Shift-double-click toggles another run.
4. Drag over edges to paint a selection. Start clearly in empty space to box-select visible edges instead.
5. Choose Patches, Strokes or Contours to continue from a compatible selection. Ctrl+A selects all target edges; Ctrl+D clears them.

### Settings and controls

| Control | What it does |
| --- | --- |
| Select all / Clear selection | Available in the current-tool popup as well as Ctrl+A and Ctrl+D. |
| Corner angle | Surface / Display sets when a boundary run is split at a sharp corner. |
| On-model edge counts | Shows unique selected-edge counts at the geometry. Disable it in Surface / Display if needed. |

### Keep in mind

This version selects target edges. General vertex/face/lasso/path selection is not part of this selection tool. Selecting an orange construction guide clears component selection and returns to guide-driven work.

## Strips

Draw a centerline and create an editable strip of quads.

[View the recorded example](https://goutam2305.github.io/#/docs/ez-topology?section=strips)

Stroke release creates geometry automatically; orange handles can reshape it.

### How to use it

1. Choose Strips. With Input set to Stroke, hold Ctrl and left-drag a short curve over a broad visible surface. Release to create the strip.
2. For discrete points, choose Input: Points, click at least two centerline points and press Enter once to finish and create the strip.
3. Drag an orange control point to reshape the attached strip. Click a handle to select its guide.
4. With Join free ends on, Ctrl-hover near either open end. The full end highlights green and shows its count. Ctrl-left-drag outward from that end, then release.
5. A joined continuation reuses the seam vertices and matches its width and Across rows. Draw toward a free end to join into it, or bridge two compatible free ends.

### Settings and controls

| Control | What it does |
| --- | --- |
| Input: Stroke / Points | Stroke is the default. Plain clicks in Stroke input select or edit; they do not begin a point curve. |
| Along | Number of length divisions (1–128). Ctrl+wheel adjusts it. |
| Across | Number of quad rows across the strip (1–128). Existing joined seams constrain this count. |
| Width | Total strip width in scene units. Shift+wheel adjusts it; start narrow on tight curvature. |
| Sharp corners | Makes point-input curve corners sharp. Drawn strokes use the shared Corner angle threshold. |
| Join free ends | Allows continuation from either end. Turning it off affects new strokes; existing joins remain. |

### Keep in mind

To continue from the other side, start at that side’s highlighted free end. Drawing backward across the parent strip is rejected.

One accidental point is recoverable: Esc clears it, switching tools cancels it, or a fresh Ctrl-drag starts a new stroke. Editing Width does not finish a pending curve.

Projection can fail at silhouettes, gaps and overlapping parts. Shorten the curve, reduce Width or restrict the source with Pick part. Previous geometry is preserved after a rejected edit.

## Strokes

Fill between two drawn rails, or continue a selected boundary.

[View the recorded example](https://goutam2305.github.io/#/docs/ez-topology?section=strokes)

A second compatible rail creates quads between the two rails.

### How to use it

1. Choose Strokes and Ctrl-left-drag the first rail. Release: an orange guide is saved, with no faces yet.
2. Draw a second rail on the same connected surface. Release to create the quad span automatically.
3. Draw another rail to continue from the latest outer rail. To work on the other side, click the earlier outer rail’s orange control before drawing beyond that side.
4. Alternatively, use Select to choose one compatible open target boundary, choose Strokes and draw a parallel rail. The span reuses the selected cage border.
5. Drag live guide handles to reshape guide-driven bands. A selection-created span is direct cage geometry: refine it with Draw, Loops or Tweak.

### Settings and controls

| Control | What it does |
| --- | --- |
| Input | Ctrl-draw rails with Stroke, or finish point-input rails with Enter. |
| Along | Divisions along guide-driven rails. Ctrl+wheel adjusts length density. A selected existing border keeps its original count. |
| Across | Rows between the rails. Shift+wheel adjusts guide-driven band rows. |
| Sharp corners | Preserve intentional corners in point-input rails. |

### Keep in mind

This version supports paired rails and compatible selected boundaries, not arbitrary intersecting stroke networks. A newly created outer boundary stays selected for the next operation.

## Patches

Define four sides or use a selected boundary to preview a quad fill.

[View the recorded example](https://goutam2305.github.io/#/docs/ez-topology?section=patches)

A green patch preview is confirmed with Enter.

### How to use it

1. For a new patch, clear component selection, choose Patches, open its settings and choose Draw outline with Input: Points.
2. Click four corners around a region on the source. The fourth closes the outline and shows a green grid. Set Along and Across, then press Enter to confirm.
3. For curved boundaries, choose Draw four sides. Click points for one side and press Enter to finish that side; repeat for all four sides. With Stroke input, Ctrl-draw each side instead.
4. Start and finish sides near existing endpoints so they form one four-sided cycle. After four compatible sides, inspect the green preview and press Enter.
5. For an existing hole, select its target boundary edges, then choose Patches. Selected edges mode previews a compatible fill automatically. Ctrl-click a boundary vertex to change a marked corner.

### Settings and controls

| Control | What it does |
| --- | --- |
| Mode | Use Draw outline for four corners, Draw four sides for curved sides, or Curve network for adjoining, editable panels. Selected edges fills a suitable cage boundary. Bridge borders joins two existing open borders. |
| Input | Points or Stroke for drawn guides. Selected-edge patches do not need a drawing input. |
| Along / Across | Grid divisions for a drawn patch. Opposite existing sides must already have matching counts. |
| Reset corners | Restore angle-based corner detection in the selected-boundary workflow. A four-sided fill needs four valid corners. |
| Enter / Esc | Confirm a valid preview / cancel it. Only patches need this preview confirmation; strips and paired rails build automatically. |

### Keep in mind

A selected four-sided hole needs matching edge counts on opposite sides. Settings never silently change or duplicate the old boundary edges.

To build neighboring panels with different densities before accepting the mesh, choose Curve network and follow the next two chapters.

Changing the source or projection filter invalidates a preview. Refresh and inspect it before confirmation. A failed preview leaves completed geometry unchanged.

## Curve network

Draw a surface panel, then grow its neighbor with one outside stroke.

This workflow uses Patches.

[View the recorded example](https://goutam2305.github.io/#/docs/ez-topology?section=curve-network)

A fitted stroke follows the cushion. A second green panel shares the first panel’s side.

### How to use it

1. Right-click Patches. Set Mode to Curve network, Action to Draw rails and Input to Stroke. On the face of a cushion, hold Ctrl and left-drag to draw a rail. Release and repeat for the opposite side.
2. The second rail is selected. Ctrl-click the first rail to add it, then choose Bridge two rails. The two ends connect and a green grid appears. Leave the grid green while planning the neighboring panels.
3. Click the orange outer side where you want to continue. Choose Extend from rail. Ctrl-drag one new curve roughly parallel to that side on the same surface. Release to connect both ends automatically. Either stroke direction works.
4. Drag an orange anchor to move it. Drag a cyan diamond to change the bend beside that anchor. Esc during the drag cancels the change. Draw the next outside rail or select another exposed side to branch out from there.
5. Press Enter with the viewport focused to accept the green network as one connected cage. An immediate Ctrl+Z restores the editable preview.

### Settings and controls

| Control | What it does |
| --- | --- |
| Along / Across | Set the default divisions along and across panels. In Draw rails, Ctrl+wheel changes Along and Shift+wheel changes Across. Link counts adjusts both. |
| Insert loop | Choose this action while the grid is green. Hover inside a regular quad, click the cyan preview to add a row, then drag that row to slide it. |

### Keep in mind

After acceptance, select a cage border and use Strokes to continue at its existing count. Curve network runs inside E-Z Topology and requires no separate solver installation.

## Rail counts

Change the density of a new panel while keeping the shared seam fixed.

This workflow uses Patches.

[View the recorded example](https://goutam2305.github.io/#/docs/ez-topology?section=rail-counts)

One outside rail changes through 5, 9, 12, 3 and 8 edges while the shared side stays at four.

### How to use it

1. Start from a green Curve network panel. Select an exposed side, choose Extend from rail, then Ctrl-drag and release a new outside rail. The new outside rail is selected.
2. Change Rail edges or use the [ and ] keys over the viewport to step by one. Try five edges on a panel growing from a four-edge seam. The interior updates and the older panel keeps its vertices.
3. Look for an asterisk beside a connector count. When the perimeter needs another edge for an all-quad fill, the tool can adjust an eligible free connector. Select that side to see its auto-balanced count.
4. To hold a connector at its present count, select it and enable Pin this rail count. If a later edit cannot make a valid fill, the previous preview stays visible. Unpin a free connector or change the requested count.
5. Orbit to inspect the redistributed edges. Continue drawing while the network is green. Press Enter in the viewport when the whole layout is ready.

### Settings and controls

| Control | What it does |
| --- | --- |
| Rail edges | Sets 1–128 edges per open span between junctions. Four edges give five vertices on an open span. Use the Rail picker when sides are close together. |
| Pin this rail count | Holds an eligible free side at its current count. Shared seams and pinned counts stay fixed during local redistribution. |

### Keep in mind

These transitions apply to pending panels. To bridge two already accepted cage borders, use equal-count runs in Bridge borders. A cut through a transition pole cannot follow a regular quad loop.

## Connect boundaries

Bridge two matching open borders or loft two matching closed loops.

This workflow uses Patches.

[View the recorded example](https://goutam2305.github.io/#/docs/ez-topology?section=connect)

New quads reuse the selected seam vertices exactly.

### How to use it

1. Choose Select and select the facing open boundary on each of the two pieces. Use Shift to add the second border.
2. Both open runs need the same number of edges. Choose Patches to preview the bridge.
3. Set Quad rows to control the span density. Two rows means one intermediate edge loop.
4. Inspect the green preview, then press Enter. The new faces share the original border vertices; this is one Undo step.
5. For two compatible closed loops, Patches creates a loft instead. Adjust Twist to align the loops before confirming.

### Settings and controls

| Control | What it does |
| --- | --- |
| Quad rows | Rows between the selected borders. Ctrl+wheel adjusts it. |
| Twist | Cyclic correspondence for a closed-loop loft. Shift+wheel adjusts it. |
| Steps / Step width | A single selected boundary can extend outward instead: Steps is row count and Step width is a scene-unit distance. |

### Keep in mind

This is the Patches boundary workflow, not an extra toolbar tool. Unequal counts, intersecting spans and folded results are rejected. Existing pins or protected seams can prevent a join.

## Contours

Create closed bands around legs, rails and other tube-like shapes.

[View the recorded example](https://goutam2305.github.io/#/docs/ez-topology?section=contours)

A second closed section creates a quad band automatically.

### How to use it

1. Choose Contours, Mode: Sections, Plane: Stroke. Frame a single leg or tube clearly.
2. Hold Ctrl and left-drag from the empty gap on one side, across the visible source, into the opposite gap. Release to create a closed section guide.
3. Cut another section at a different height. The second section creates quads between the contours; further cuts continue the band.
4. Watch for the green source-hit marker during a cut. A missed or open section does not change completed geometry.
5. Choose Edit guides to edit existing contours without cutting again. Two selected compatible closed guides can edit an earlier band; compatible selected cage loops can continue too.

### Settings and controls

| Control | What it does |
| --- | --- |
| Mode: Sections / Edit guides | Create new sections or work on existing guides. |
| Plane: X / Y / Z / View / Stroke | Fixed world axes, camera plane, or a plane derived from the stroke direction and view. |
| Along | Divisions around the band. Ctrl+wheel adjusts density. |
| Across | Rows between contours. |
| Twist | Alignment around the closed band. Shift+wheel adjusts correspondence. |

### Keep in mind

The cut must cross the selected source or filter and produce a closed section. Restrict overlapping furniture parts with Pick part or Pick material. Explicit contour extraction can take seconds on a dense source; it is not performed continuously while orbiting.

## Loops

Insert and adjust edge loops on a compatible quad cage.

[View the recorded example](https://goutam2305.github.io/#/docs/ez-topology?section=loops)

Hover feedback identifies the affected loop before insertion or sliding.

### How to use it

1. Choose Loops and hover over a cyan cage edge. Inspect the loop preview, then click to insert.
2. Ctrl + middle-click centers the new loop.
3. Ctrl + Shift + middle-drag slides a supported regular interior loop.
4. Ctrl + Shift-click on a regular interior edge dissolves its loop. Middle-drag is the slide gesture; left-button deletion is a different action.

### Settings and controls

| Control | What it does |
| --- | --- |
| Shared display controls | Use edge width, point size and on-model counts to make the preview clear. |
| Topology requirements | Sliding and dissolving require a compatible regular loop. Poles, branches and unsupported boundaries can stop the operation. |

### Keep in mind

Native middle-drag pan and Alt + middle-drag orbit remain navigation. Keep the complete modifier/button chord for a loop edit; inspect the highlight first.

## Tweak

Move vertices with a visible brush, or use exact component dragging.

[View the recorded example](https://goutam2305.github.io/#/docs/ez-topology?section=tweak)

The brush circle shows the influence radius before the stroke.

### How to use it

1. Choose Tweak and start with Brush: Grab. Hover over cyan topology; the circle shows the working radius.
2. Left-drag to move the vertices under the starting circle with a soft influence. Grab uses stroke-start displacement, so returning to the same endpoint returns the same displacement.
3. Use Nudge to carry vertices as the moving circle crosses the surface. Pinch pulls toward the brush center; Magnify pushes away.
4. Use Component for exact vertex, edge or face dragging. Shift-drag temporarily relaxes.
5. If the brush has no effect, check for purple protected rings, the Borders policy and the source filter. Esc cancels a stroke; a completed stroke is one Undo step.

### Settings and controls

| Control | What it does |
| --- | --- |
| Brush | Grab, Nudge, Pinch, Magnify or Component. |
| Radius | Viewport pixels, 6–500. [ and ] resize the active brush. |
| Strength | Influence from 0.02 to 1. Shift+[ and Shift+] adjust it. |
| Falloff | Smooth softens the edge; Linear fades evenly; Constant is uniform; Sharp concentrates influence near the center. |
| Borders | Pinned holds boundary vertices; Tangent slides straight sections while retaining corners; Free allows boundary movement. |

### Keep in mind

Tweak and Relax remember separate radius, strength and falloff values. Pins, masks, source visibility and projection filters constrain both brushes. Projection failure restores the stroke.

## Relax

Smooth the cage, balance spacing or improve quad shape and flow.

[View the recorded example](https://goutam2305.github.io/#/docs/ez-topology?section=relax)

Local brush passes respect the source surface and protected vertices.

### How to use it

1. Choose Relax. Begin with Smooth, Strength 0.25 and one iteration; left-drag over the cage.
2. Try Edge spacing to balance adjacent edge lengths, Face shape to improve quad parallelograms, or Edge flow to straighten opposing rails.
3. Use Shift+P over a vertex to toggle a pin. Purple rings show protected vertices.
4. Enable Paint protection mask to paint protected areas; Shift-drag erases that mask. Disable the option or press Esc to return to relaxation.
5. Esc cancels an active stroke. A successful completed stroke has one Undo step. Release finishes queued local updates before committing.

### Settings and controls

| Control | What it does |
| --- | --- |
| Brush | Smooth, Edge spacing, Face shape or Edge flow. Flow can have little effect at poles without a reliable opposing pair. |
| Radius / Strength / Falloff | Independent from Tweak. Use [ / ] for radius and Shift+[ / Shift+] for strength. |
| Iterations | 1–12 local steps. Strength is distributed across the steps; higher settings require more work. |
| Update | Parallel calculates a step from previous positions. Sequential also uses earlier accepted changes within that step. |
| Borders | Pinned, Tangent or Free, with the same protection behavior as Tweak. |
| Paint protection mask | Paint protected vertices instead of relaxing; Shift-drag erases the mask. Pins and masks survive cage save/resume. |

### Keep in mind

Excessive relaxation can fold a face; invalid results are rejected. Use smaller local strokes and lower strength on tight detail. Shift-relax is off by default in advanced construction tools so it does not interfere with drawing.

## Shared settings

Right-click the active tool or click Settings. Open Surface / Display for shared controls.

| Control | What it does |
| --- | --- |
| Auto-weld | Reuse nearby eligible cage vertices during supported creation and movement. Enabled by default. |
| Snap radius | Screen-space snapping distance: 3–80 viewport pixels. Default 14. |
| Face opacity | Translucent cage visibility: 0.05–1. Default 0.42. |
| Mesh color | Choose the target cage color. |
| Point size / Edge width | Point size 1–10; edge width 0.5–5. Use them to keep a dense cage readable. |
| Stroke spacing | Pointer sampling spacing: 2–30 pixels. Default 6. Lower spacing records more points. |
| Corner angle | Sharp-corner detection threshold: 10–170 degrees. Default 60. Also affects boundary run selection. |
| On-model edge counts | Display selected-edge counts and guide/strip dimensions on the model. |
| Tool color accents | Enable individual tool colors or return to neutral icons. |
| Shift relax in advanced tools | Optional temporary relaxation in Strips, Strokes, Patches and Contours. Off by default and disabled while a point draft is pending. |
| Symmetry: Off / X / Y / Z | Source-centered mirrored editing. Start with an empty or compatible cage; an arbitrary asymmetric cage may be rejected. |
| Projection filter: All | Use the entire assigned source for projection. |
| Projection filter: Pick part / Pick material | Choose the source region to project onto. Click the intended part or material area; Esc cancels picking. Useful for overlapping furniture parts. |
| Shortcuts | Optional per-tool switching shortcuts. Native view/transform keys and Undo remain reserved; conflicting shortcuts are rejected. Preferences are per-user and require no administrator access. |

Numeric edits apply on Enter or focus loss. Esc discards an unconfirmed numeric edit and closes the popup.

## Shortcut reference

| Control | What it does |
| --- | --- |
| Middle-drag | Pan using 3ds Max navigation. |
| Alt + middle-drag | Orbit using 3ds Max navigation. |
| Mouse wheel | Zoom. |
| F / P / T / L / B | Front / Perspective / Top / Left / Bottom view. |
| Q / W / E / R | Leave editing and use the native selection/transform tool. Pick the cage to resume. |
| Ctrl+Z / Ctrl+Y | Undo / Redo. |
| Esc | Cancel a draft, preview or active stroke; while idle, finish editing. |
| Enter | Finish point input or confirm a valid patch preview. In a numeric field, apply the field edit. |
| Tab + left-drag | Extend one border edge in Draw. |
| Tab + middle-drag | Extend a regular border run or ring in Draw. |
| Ctrl + left-drag | Draw a construction stroke in Strips, Strokes, Patches or Contours. |
| Ctrl+wheel | Adjust active guide density; selected boundary patches adjust rows/steps. |
| [ / ] in Curve network | Decrease or increase the selected rail count by one edge per open span with the pointer over the viewport. |
| Shift+wheel | Strips: width. Strokes: guide-driven rows. Contours/closed lofts: twist. Selected step: width. |
| Ctrl-hover / Ctrl-click | Preview / insert a loop in Draw. |
| Ctrl + middle-click | Insert a centered loop. |
| Ctrl + Shift + middle-drag | Slide a supported regular interior loop. |
| Ctrl + Shift + left-drag | Sweep-delete crossed faces when starting inside a face in Draw. |
| Ctrl + Shift-click | Dissolve a regular interior edge loop. |
| Delete / Backspace | Delete the hovered component. |
| X + left-drag | Erase exact hovered components. |
| Shift-drag | Temporary relax in Draw, Loops and Tweak. Optional for advanced tools. |
| Shift+P | Toggle a pin under the pointer. |
| [ / ] | Decrease / increase active brush radius. |
| Shift+[ / Shift+] | Decrease / increase active brush strength. |
| Shift-click in Select | Toggle a target edge in the selection. |
| Double-click in Select | Select a continuous boundary run; Shift-double-click toggles it. |
| Ctrl+A / Ctrl+D | Select all target edges / clear edge selection. |

## Troubleshooting

### I drew one point and nothing happens

In Points input, Strips needs at least two points and Enter. An outline patch needs four corners. Esc clears the draft; switching tools cancels it. In Stroke input, hold Ctrl and draw rather than clicking.

### The first stroke did not create any faces

Strokes needs two rails and Contours needs two closed sections. The first is a construction guide; the second creates the span.

### The patch preview is missing

Draw outline needs four corners. Selected edges needs a suitable cage border with matching opposite counts. In Curve network, check that each region closes on one source surface. Read the reason in Patches settings.

### A rail count stays at the last value

Look for pinned or shared sides. An odd perimeter cannot form an all-quad panel with every other count fixed. Unpin a free connector or try the next count, then inspect the green preview.

### The strip is on the wrong side or cannot project

Use a visible broad surface, reduce Width, shorten the stroke and avoid crossing a silhouette or gap. Pick part/material to restrict overlapping source pieces.

### I want to continue from the other side

Draw: click the desired border edge. Strips: Ctrl-drag outward from that highlighted free end. Strokes: select the earlier outer rail, then draw beyond it; or select a cage border in Select first.

### The brush circle moves but the cage does not

Check pins, the protection mask, Borders: Pinned, source filtering and whether the pointer is over cyan cage geometry. Use Free borders only when boundary movement is intended.

### A number edit gives an error

Field edits apply on Enter or focus loss. A rejected value returns to its last accepted value; it does not complete a pending curve. Esc clears a recoverable popup error.

### Picking or contour cutting takes time

Picking prepares the dense source once. Explicit contour extraction can also take seconds. Use a part/material filter on overlapping or dense furniture; idle hover and orbit reuse the source cache.

## Current limits

- Guide-driven strips and patches stay editable while their recipes remain attached. Direct topology edits can bake the affected guide region.
- Changing density across an existing shared seam can be rejected to preserve neighboring faces and protected vertices.
- Curve network can redistribute unequal counts on a pending panel. Bridge borders still requires two equal-count runs on a connected source part.
- For automatic whole-surface topology, Guided Auto includes Flow direction and Attract edge path. These influence the layout. Exact guide chains and support rows require the optional QuadWild runtime described in the installed QUICKSTART.md. The manual Curve network workflow runs with the installer alone.
- Enter commits a curve network to ordinary cage faces. Immediate Undo restores its handles. A saved, accepted network cannot be reopened as editable rails.
- Source-centered symmetry needs an empty or compatible cage. Cuts through transition poles, per-anchor strip width and UV transfer are outside this release.
- The overlay is translucent and front-facing; complex overlaps do not have full per-pixel masking. Restrict the source part when necessary.
- 3ds Max 2026 is the current test platform. Maya support is planned and is not included in this beta.

Examples are recorded in a separate 3ds Max scene using scripted input to the actual beta tools. They demonstrate individual operations, not a complete production model.
