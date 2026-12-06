// Game engine for Mira and the Sunken Bell: state, hotspot clicks, item use
// and combination, dialogue, hints, the ending, and restart. The story table
// in story.js says where things are; this file says what they do.

import { paintRoom, miraFigure, itemIcon } from './art.js';
import { ITEMS, ROOMS, OPENING, HINTS, ENDING_TEXT } from './story.js';

export function freshState() {
  return {
    room: 'lamp',
    inventory: [],
    selected: null,
    flags: {},
    speaker: OPENING.speaker,
    text: OPENING.text,
    miraX: ROOMS.lamp.miraX,
    moves: 0,
    ended: false,
  };
}

const $ = (id) => document.getElementById(id);

export class BellGame {
  constructor() {
    this.state = freshState();
    $('hint-button').addEventListener('click', () => this.showHint());
    $('restart-button').addEventListener('click', () => this.restart());
    $('play-again-button').addEventListener('click', () => this.restart());
  }

  restart() {
    this.state = freshState();
    this.render();
  }

  say(speaker, text) {
    this.state.speaker = speaker;
    this.state.text = text;
  }

  give(itemId) {
    if (!this.state.inventory.includes(itemId)) this.state.inventory.push(itemId);
  }

  takeAway(itemId) {
    this.state.inventory = this.state.inventory.filter((id) => id !== itemId);
    if (this.state.selected === itemId) this.state.selected = null;
  }

  has(itemId) {
    return this.state.inventory.includes(itemId);
  }

  goTo(room, speaker, text) {
    this.state.room = room;
    this.state.miraX = ROOMS[room].miraX;
    this.state.selected = null;
    if (text) this.say(speaker, text);
  }

  progressLine() {
    const f = this.state.flags;
    const steps = [
      f.oilTaken, f.drawerOpen, f.cupboardOpen, f.gullFed,
      f.gearTaken, f.grappleMade, f.winchReady, f.bellRaised, f.bellRung,
    ];
    const done = steps.filter(Boolean).length;
    return `Bell rescue: ${done} of ${steps.length} steps done · ${this.state.moves} clicks`;
  }

  showHint() {
    const f = this.state.flags;
    let index = 0;
    if (f.oilTaken && f.drawerOpen) index = 2;
    if (f.cupboardOpen) index = 3;
    if (f.gullFed && f.gearTaken) index = 4;
    if (f.grappleMade) index = 5;
    if (f.bellRaised) index = 6;
    this.say('Mira (thinking)', HINTS[index]);
    this.render();
  }

  clickItem(itemId) {
    const s = this.state;
    s.moves += 1;
    if (s.selected && s.selected !== itemId) {
      const pair = [s.selected, itemId].sort().join('+');
      if (pair === 'hook+rope') {
        this.takeAway('rope');
        this.takeAway('hook');
        this.give('grapple');
        s.flags.grappleMade = true;
        s.selected = null;
        this.say('Mira', 'Rope tied to the iron hook with a harbour knot. Now I can reach the sunken bell.');
      } else {
        this.say('Mira', `The ${ITEMS[s.selected].name.toLowerCase()} and the ${ITEMS[itemId].name.toLowerCase()} do not belong together.`);
        s.selected = null;
      }
    } else if (s.selected === itemId) {
      s.selected = null;
      this.say('Mira', ITEMS[itemId].look);
    } else {
      s.selected = itemId;
      this.say('Mira', `${ITEMS[itemId].name} in hand. Now click where to use it.`);
    }
    this.render();
  }

  clickHotspot(hotspot) {
    const s = this.state;
    const f = s.flags;
    s.moves += 1;
    s.miraX = Math.min(92, Math.max(8, hotspot.x));
    const using = s.selected;
    const useOn = (itemId) => using === itemId;
    const refuse = () => {
      this.say('Mira', `The ${ITEMS[using].name.toLowerCase()} is no use on the ${hotspot.label.toLowerCase()}.`);
      s.selected = null;
    };

    switch (hotspot.id) {
      case 'window':
      case 'ship':
      case 'shoreShip':
        this.say('Mira', 'There she is — a brig under full sail, and the rocks are right under her bow. She needs the bell.');
        break;
      case 'lamp':
        this.say('Mira', 'The great lamp still burns. Light alone will not warn her off the rocks; sound will.');
        break;
      case 'oil':
        if (!f.oilTaken) {
          f.oilTaken = true;
          this.give('oil');
          this.say('Mira', 'Oil can taken. Somewhere out there, rust is about to lose an argument.');
        } else this.say('Mira', 'The oil can is already in my hand.');
        break;
      case 'logbook':
        this.say('Mira', 'Logbook, last night: "Bell rope frayed. Winch rusted stiff. Gull stole the spare brass gear again." Helpful bird.');
        break;
      case 'drawer':
        if (!f.drawerOpen) {
          f.drawerOpen = true;
          this.give('key');
          this.say('Mira', 'The drawer sticks, then gives. Inside: a brass key with a fish on it.');
        } else this.say('Mira', 'Empty now, apart from a smell of cedar and old charts.');
        break;
      case 'rope':
        if (!f.ropeTaken) {
          f.ropeTaken = true;
          this.give('rope');
          this.say('Mira', 'Rope coil taken. Tar, salt, and possibility.');
        } else this.say('Mira', 'I already have the rope.');
        break;
      case 'toKitchen':
        this.goTo('kitchen', 'Mira', 'Down to the cottage kitchen. Something smells of tea and cat.');
        break;
      case 'toGallery':
        this.goTo('gallery', 'Mira', 'Out onto the gallery. The wind is doing its best to steal my hat.');
        break;
      case 'toLamp':
        this.goTo('lamp', 'Mira', 'Back up to the lamp room.');
        break;
      case 'galleryDoor':
        this.goTo('lamp', 'Mira', 'Back inside, out of the wind.');
        break;
      case 'toShore':
        this.goTo('shore', 'Mira', 'Down the cliff path to the shore. There is the bell, half drowned.');
        break;
      case 'toGalleryFromShore':
        this.goTo('gallery', 'Mira', 'Up the path to the gallery again.');
        break;
      case 'cupboard':
        if (f.cupboardOpen) {
          this.say('Mira', 'Jars, tins, and one heroic smell of pickled herring. I have what I need.');
        } else if (useOn('key')) {
          f.cupboardOpen = true;
          s.selected = null;
          this.give('biscuit');
          this.give('hook');
          this.say('Mira', 'The fish key turns. Inside: a ship\'s biscuit and a heavy iron hook. Both mine now.');
        } else if (using) refuse();
        else this.say('Mira', 'Locked. A fish-shaped keyhole, which feels like a clue about the key.');
        break;
      case 'stove':
        this.say('Mira', 'The stove ticks as it cools. No time for tea; a ship is coming.');
        break;
      case 'kitchenWindow':
        this.say('Mira', 'Dawn over the harbour. Pretty, and far too quiet without a bell.');
        break;
      case 'cat':
        if (f.bellRung) this.say('Miso', 'Mrrp. (Translation: the bell rang, the ship lived, breakfast is late.)');
        else if (f.gullFed) this.say('Miso', 'Mew. (Translation: you fed the gull. I saw. I remember everything.)');
        else if (f.cupboardOpen) this.say('Miso', 'Mrrrow. (Translation: the biscuit is not for me, is it? The gull on the gallery would trade shiny things for it.)');
        else this.say('Miso', 'Mew. (Translation: the cupboard key is in the lamp-room drawer. Also, the gull stole the winch gear. Also, breakfast.)');
        break;
      case 'telescope':
        this.say('Mira', 'Through the telescope: the brig\'s crew are watching the lamp, not the rocks. They need a sound to steer by.');
        break;
      case 'gull':
        if (f.gearTaken) {
          this.say('Mira', 'The gull is digesting my biscuit and pretending we never met.');
        } else if (f.gearDropped) {
          f.gearTaken = true;
          this.give('gear');
          this.say('Mira', 'Brass gear recovered. The winch will turn again — once it is oiled.');
        } else if (useOn('biscuit')) {
          f.gullFed = true;
          f.gearDropped = true;
          this.takeAway('biscuit');
          s.selected = null;
          this.say('Mira', 'The gull drops the brass gear, snatches the biscuit, and leaves like a tiny landlord. Click the nest to take the gear.');
        } else if (using) refuse();
        else this.say('Mira', 'A gull sits on its nest, one foot on a shiny brass gear. It looks open to bribery. Edible bribery.');
        break;
      case 'winch':
        if (useOn('oil')) {
          f.winchOiled = true;
          s.selected = null;
          this.say('Mira', 'Oil into every rusted joint. The winch sighs and remembers how to turn.');
          this.checkWinchReady();
        } else if (useOn('gear')) {
          if (!f.winchOiled) {
            this.say('Mira', 'The gear will not seat on a rusted axle. Oil first, then the gear.');
            s.selected = null;
          } else {
            f.gearFitted = true;
            this.takeAway('gear');
            s.selected = null;
            this.say('Mira', 'The brass gear clicks home. The winch is whole again.');
            this.checkWinchReady();
          }
        } else if (using) refuse();
        else if (f.winchReady) this.say('Mira', 'Oiled, geared, and ready. Hook the bell, then crank.');
        else this.say('Mira', `The shore winch: ${f.winchOiled ? 'oiled' : 'rusted stiff'}, and ${f.gearFitted ? 'its gear is fitted' : 'its brass gear is missing'}.`);
        break;
      case 'bell':
        if (f.bellRaised) {
          f.bellRung = true;
          s.ended = true;
          this.say('Mira', 'BOOM. BOOM. BOOM. Hear that, captain? Turn away from the rocks!');
        } else if (useOn('grapple')) {
          f.bellHooked = true;
          s.selected = null;
          this.say('Mira', 'The hook catches the bell\'s crown and holds. Now the winch crank, with everything I have.');
          this.checkWinchReady();
        } else if (using) refuse();
        else this.say('Mira', 'The harbour bell, half sunk in the shallows. Too heavy to lift by hand; it needs a hook, a rope, and the winch.');
        break;
      case 'crank':
        if (f.bellRaised) {
          this.say('Mira', 'The bell is up. Ring it — click the bell itself.');
        } else if (f.winchReady && f.bellHooked) {
          f.bellRaised = true;
          this.say('Mira', 'Crank, creak, splash — the bell rises out of the shallows, streaming seawater and morning light. Now ring it!');
        } else if (!f.bellHooked) {
          this.say('Mira', 'Cranking now would haul up nothing but rope. Hook the bell first.');
        } else {
          this.say('Mira', 'The crank will not budge. The winch needs oil and its brass gear before it lifts anything.');
        }
        break;
      default:
        this.say('Mira', 'Nothing to do there.');
    }
    this.render();
  }

  checkWinchReady() {
    const f = this.state.flags;
    if (f.winchOiled && f.gearFitted) f.winchReady = true;
  }

  visibleHotspots() {
    const f = this.state.flags;
    return ROOMS[this.state.room].hotspots.filter((h) => {
      if (h.id === 'oil' && f.oilTaken) return false;
      if (h.id === 'rope' && f.ropeTaken) return false;
      if (h.id === 'cupboard' && f.cupboardOpen) h = { ...h, label: 'Open cupboard' };
      return true;
    }).map((h) => {
      if (h.id === 'cupboard' && f.cupboardOpen) return { ...h, label: 'Open cupboard' };
      if (h.id === 'gull' && f.gearDropped && !f.gearTaken) return { ...h, label: 'Take brass gear' };
      if (h.id === 'bell' && f.bellRaised) return { ...h, label: 'Ring the bell!' };
      return h;
    });
  }

  render() {
    const s = this.state;
    $('scene').innerHTML = paintRoom(s.room, s);
    $('room-name').textContent = ROOMS[s.room].name;
    $('speaker').textContent = s.speaker;
    $('dialogue-text').textContent = s.text;
    $('verb-line').textContent = s.selected
      ? `Using: ${ITEMS[s.selected].name}. Click a hotspot to use it there, or another item to combine.`
      : 'Click a glowing hotspot. Click an item, then a hotspot, to use it.';
    const mira = $('mira');
    mira.innerHTML = miraFigure();
    mira.style.left = `${s.miraX}%`;

    const layer = $('hotspots');
    layer.innerHTML = '';
    for (const hotspot of this.visibleHotspots()) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'hotspot';
      button.style.left = `${hotspot.x}%`;
      button.style.top = `${hotspot.y}%`;
      button.setAttribute('aria-label', hotspot.label);
      button.innerHTML = `<span class="ring"></span><span class="chip">${hotspot.label}</span>`;
      button.addEventListener('click', () => this.clickHotspot(hotspot));
      layer.appendChild(button);
    }

    const strip = $('inventory');
    strip.innerHTML = '';
    if (s.inventory.length === 0) {
      strip.innerHTML = '<span class="inventory-empty">Empty pockets. The lamp room holds useful things.</span>';
    }
    for (const itemId of s.inventory) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'item' + (s.selected === itemId ? ' selected' : '');
      button.innerHTML = `${itemIcon(itemId)}<span class="item-name">${ITEMS[itemId].name}</span>`;
      button.addEventListener('click', () => this.clickItem(itemId));
      strip.appendChild(button);
    }
    $('progress').textContent = this.progressLine();

    const banner = $('ending-banner');
    banner.hidden = !s.ended;
    if (s.ended) $('ending-text').textContent = ENDING_TEXT;
  }
}
