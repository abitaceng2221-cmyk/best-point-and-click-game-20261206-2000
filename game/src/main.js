// Boot for Mira and the Sunken Bell, plus the screenshot poses the maker
// used: ?shot=cover, ?shot=gallery, ?shot=shore and ?shot=ending place the
// game in a real mid-story state so each screenshot is an honest render.

import { BellGame } from './engine.js';

const game = new BellGame();

function poseForScreenshot(name) {
  const s = game.state;
  if (name === 'cover') {
    s.flags.oilTaken = true;
    s.flags.drawerOpen = true;
    s.inventory = ['oil', 'key'];
    s.miraX = 58;
    game.say('Mira', 'Oil can and the fish key. The logbook says the gull stole the winch gear — and the ship is coming.');
  } else if (name === 'gallery') {
    s.room = 'gallery';
    s.flags.oilTaken = true;
    s.flags.drawerOpen = true;
    s.flags.cupboardOpen = true;
    s.inventory = ['oil', 'biscuit', 'hook'];
    s.miraX = 34;
    game.say('Mira', 'There is the gull, sitting on the brass gear. Miso was right: edible bribery it is.');
  } else if (name === 'shore') {
    s.room = 'shore';
    s.flags.oilTaken = true;
    s.flags.drawerOpen = true;
    s.flags.cupboardOpen = true;
    s.flags.gullFed = true;
    s.flags.gearTaken = true;
    s.flags.grappleMade = true;
    s.inventory = ['oil', 'gear', 'grapple'];
    s.miraX = 58;
    game.say('Mira', 'The sunken bell, the rusty winch, and everything I need in my pockets. Oil first.');
  } else if (name === 'ending') {
    s.room = 'shore';
    s.flags.oilTaken = true;
    s.flags.drawerOpen = true;
    s.flags.cupboardOpen = true;
    s.flags.gullFed = true;
    s.flags.gearTaken = true;
    s.flags.grappleMade = true;
    s.flags.winchOiled = true;
    s.flags.gearFitted = true;
    s.flags.winchReady = true;
    s.flags.bellHooked = true;
    s.flags.bellRaised = true;
    s.flags.bellRung = true;
    s.inventory = ['oil', 'key'];
    s.miraX = 62;
    s.ended = true;
    game.say('Mira', 'BOOM. BOOM. BOOM. Hear that, captain? Turn away from the rocks!');
  }
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) poseForScreenshot(shot);
game.render();
