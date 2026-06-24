// One waypoint per section. The CameraRig + Avatar damp toward whichever
// waypoint scrollState.activeIndex currently points to, blending continuously
// as the user scrolls (see CameraRig.jsx / Avatar.jsx).

export const SECTION_IDS = [
  'hero',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'contact',
]

export const waypoints = [
  // 0 — Hero: avatar front and centre-right, camera resting.
  {
    camera: { pos: [0, 0.05, 7.4], fov: 32, lookAt: [0.45, 0, 0] },
    avatar: { pos: [2.35, -0.15, 0], rot: [0, -0.32, 0], scale: 1.12 },
  },
  // 1 — About: slight turn, as if listening.
  {
    camera: { pos: [0.25, 0.05, 7.6], fov: 32, lookAt: [0.55, 0, 0] },
    avatar: { pos: [2.55, -0.05, -0.4], rot: [0, -0.55, 0], scale: 1.0 },
  },
  // 2 — Skills: pulled back a touch, accent shapes get room to orbit.
  {
    camera: { pos: [0.3, 0.15, 7.9], fov: 32, lookAt: [0.55, 0, 0] },
    avatar: { pos: [2.65, 0.05, -0.7], rot: [0, -0.7, 0], scale: 0.92 },
  },
  // 3 — Projects: smaller + tucked toward the edge so it never fights the grid.
  {
    camera: { pos: [0.15, 0.25, 8.3], fov: 30, lookAt: [0.5, 0.1, 0] },
    avatar: { pos: [2.95, 0.35, -1.3], rot: [0, -0.95, 0], scale: 0.74 },
  },
  // 4 — Experience: turned slightly toward the timeline.
  {
    camera: { pos: [0.1, 0.1, 7.7], fov: 32, lookAt: [0.45, 0, 0] },
    avatar: { pos: [2.5, -0.1, -0.5], rot: [0, 0.12, 0], scale: 0.95 },
  },
  // 5 — Education: upright, attentive.
  {
    camera: { pos: [0.15, 0.05, 7.6], fov: 32, lookAt: [0.5, 0, 0] },
    avatar: { pos: [2.55, -0.05, -0.45], rot: [0, -0.18, 0], scale: 0.98 },
  },
  // 6 — Contact: closest + warmest, the closing moment.
  {
    camera: { pos: [0, 0, 7.1], fov: 33, lookAt: [0.35, 0, 0] },
    avatar: { pos: [2.2, -0.1, 0.35], rot: [0, -0.3, 0], scale: 1.2 },
  },
]
