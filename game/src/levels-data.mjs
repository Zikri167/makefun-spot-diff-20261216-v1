// Level catalogue for The Clockwork Observatory.
// Every panel is drawn in a 560 x 400 logical space. Each difference owns a
// centre and a forgiving radius in that space, plus the line the game speaks
// when the player finds it. The scene painters read the same ids, so a
// difference the data promises is a difference the picture really shows.

export const PANEL_W = 560;
export const PANEL_H = 400;

export const LEVELS = [
  {
    id: 'rooftop',
    title: 'Level 1 · Rooftop at Dusk',
    place: 'The observatory roof, first stars out',
    parSeconds: 150,
    hints: 3,
    differences: [
      { id: 'moon', x: 492, y: 56, r: 30, found: 'The moon filled itself in.' },
      { id: 'clocktower', x: 438, y: 148, r: 27, found: 'The far clock tells another hour.' },
      { id: 'lantern', x: 92, y: 298, r: 27, found: 'One lantern burns sea-green.' },
      { id: 'cat', x: 472, y: 320, r: 34, found: 'The parapet cat has slipped away.' },
      { id: 'telescope', x: 302, y: 202, r: 30, found: 'A ruby band rings the telescope.' },
      { id: 'starchart', x: 432, y: 260, r: 29, found: 'A new star joins the chart.' },
      { id: 'domewindow', x: 128, y: 248, r: 27, found: 'The dome window went dark.' },
    ],
  },
  {
    id: 'clockroom',
    title: 'Level 2 · The Clock Room',
    place: 'Inside the tower, gears breathing',
    parSeconds: 180,
    hints: 3,
    differences: [
      { id: 'owl', x: 96, y: 148, r: 30, found: 'The owl traded its bow for teal.' },
      { id: 'gearhub', x: 182, y: 214, r: 31, found: 'The great gear lost its brass heart.' },
      { id: 'pendulum', x: 300, y: 322, r: 30, found: 'The pendulum bob turned to a crescent.' },
      { id: 'rosewindow', x: 300, y: 82, r: 32, found: 'One rose petal changed its glass.' },
      { id: 'scroll', x: 432, y: 340, r: 30, found: 'A scroll ribbon turned violet.' },
      { id: 'lamp', x: 472, y: 138, r: 28, found: 'The hanging lamp burns sea-green.' },
      { id: 'book', x: 92, y: 332, r: 28, found: 'A book spine swapped its colour.' },
    ],
  },
  {
    id: 'terrace',
    title: 'Level 3 · Terrace of Stars',
    place: 'Midnight tea above town',
    parSeconds: 210,
    hints: 2,
    differences: [
      { id: 'balloon', x: 458, y: 86, r: 32, found: 'The far balloon changed its stripes.' },
      { id: 'constellation', x: 148, y: 72, r: 30, found: 'A star went missing from the lyre.' },
      { id: 'globe', x: 268, y: 246, r: 37, found: 'A continent on the globe turned gold.' },
      { id: 'teapot', x: 432, y: 288, r: 30, found: 'The teapot poured itself crimson.' },
      { id: 'flower', x: 96, y: 282, r: 30, found: 'The potted blooms blushed pink.' },
      { id: 'stringlight', x: 307, y: 144, r: 27, found: 'One string bulb went out.' },
      { id: 'cushion', x: 188, y: 350, r: 30, found: 'The floor cushion lost its moon.' },
    ],
  },
];

export function differenceById(level, id) {
  return level.differences.find((d) => d.id === id) ?? null;
}
