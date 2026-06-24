// A plain mutable object — read every frame inside useFrame() instead of
// going through React state, so the 3D scene updates at 60fps without
// re-rendering the component tree on every scroll pixel.

export const scrollState = {
  activeIndex: 0, // index of the section currently driving the 3D scene
  sectionProgress: 0, // 0..1 progress through the active section
  pageProgress: 0, // 0..1 progress across the entire document
  pointer: { x: 0, y: 0 }, // normalized pointer position, -1..1
  ready: false, // flips true once the loader has finished
}
