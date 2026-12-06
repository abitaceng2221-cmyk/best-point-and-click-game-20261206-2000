// Story data for Mira and the Sunken Bell: items, rooms, hotspots and the
// lines Mira and Miso say. The engine in engine.js reads this table and
// decides what each click does; nothing here runs the game by itself.

export const ITEMS = {
  oil: { name: 'Oil can', look: 'Lamp oil. Thick, amber, and exactly what rust hates.' },
  key: { name: 'Brass key', look: 'A small brass key with a fish stamped on its bow.' },
  rope: { name: 'Rope coil', look: 'Good harbour rope, smelling of tar and salt.' },
  biscuit: { name: 'Biscuit', look: 'One ship\'s biscuit. Hard enough to file a tooth on.' },
  hook: { name: 'Iron hook', look: 'A heavy iron hook, made for hauling nets and bells.' },
  gear: { name: 'Brass gear', look: 'The winch gear the gull stole. Shiny enough to start a feud.' },
  grapple: { name: 'Rope and hook', look: 'Rope tied fast to the iron hook. Now it can reach a bell.' },
};

export const ROOMS = {
  lamp: {
    name: 'The Lamp Room',
    miraX: 34,
    hotspots: [
      { id: 'window', label: 'Window and ship', x: 18, y: 34 },
      { id: 'lamp', label: 'Great lamp', x: 50, y: 40 },
      { id: 'oil', label: 'Oil can', x: 37, y: 74 },
      { id: 'logbook', label: 'Logbook', x: 71, y: 50 },
      { id: 'drawer', label: 'Desk drawer', x: 77, y: 66 },
      { id: 'rope', label: 'Rope coil', x: 94, y: 79 },
      { id: 'toKitchen', label: 'Stairs down', x: 90, y: 34 },
      { id: 'toGallery', label: 'Door to gallery', x: 7, y: 62 },
    ],
  },
  kitchen: {
    name: 'The Cottage Kitchen',
    miraX: 58,
    hotspots: [
      { id: 'cupboard', label: 'Locked cupboard', x: 21, y: 52 },
      { id: 'stove', label: 'Stove', x: 54, y: 68 },
      { id: 'cat', label: 'Miso the cat', x: 77, y: 72 },
      { id: 'kitchenWindow', label: 'Kitchen window', x: 80, y: 30 },
      { id: 'toLamp', label: 'Stairs up', x: 9, y: 34 },
    ],
  },
  gallery: {
    name: 'The Gallery',
    miraX: 56,
    hotspots: [
      { id: 'gull', label: 'Gull and nest', x: 15, y: 56 },
      { id: 'telescope', label: 'Telescope', x: 74, y: 46 },
      { id: 'ship', label: 'Ship and rocks', x: 27, y: 40 },
      { id: 'galleryDoor', label: 'Back inside', x: 94, y: 30 },
      { id: 'toShore', label: 'Path to shore', x: 46, y: 84 },
    ],
  },
  shore: {
    name: 'The Shore',
    miraX: 72,
    hotspots: [
      { id: 'winch', label: 'Rusty winch', x: 20, y: 68 },
      { id: 'bell', label: 'Sunken bell', x: 43, y: 74 },
      { id: 'crank', label: 'Winch crank', x: 29, y: 76 },
      { id: 'shoreShip', label: 'Ship and rocks', x: 72, y: 38 },
      { id: 'toGalleryFromShore', label: 'Path up', x: 90, y: 70 },
    ],
  },
};

export const OPENING = {
  speaker: 'Mira',
  text: 'The storm knocked our harbour bell into the shallows, and a ship is steering for the rocks. I have to raise that bell and ring it — fast.',
};

export const HINTS = [
  'Start in the lamp room: take the oil can and the rope, and read the logbook.',
  'The desk drawer holds a brass key. The kitchen cupboard is locked.',
  'Miso knows things. Talk to the cat, then unlock the cupboard.',
  'A gull guards something shiny on the gallery. Gulls love biscuits.',
  'Tie the rope to the iron hook: click one in your inventory, then the other.',
  'At the shore: oil the rusty winch, fit the brass gear, hook the bell, then crank.',
  'The bell is up. Click it and ring for all you are worth.',
];

export const ENDING_TEXT =
  'The bell booms over the water. Out beyond the rocks the ship turns, lanterns swinging, ' +
  'and slides safely into harbour as the sun comes up. Miso, unimpressed, asks for breakfast.';
