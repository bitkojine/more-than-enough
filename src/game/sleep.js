/* Asleep until a tap (Watch, 2026-11-02). Browsers keep a page silent until
 * the player does something on it, so the game starts asleep: grey, still,
 * Wiki dozing on Mica's hood, "Tap to wake" under Mica. One tap or key
 * anywhere wakes it, and that same press wakes the sound (audio.js listens
 * in the capture phase first), so the music-box hello plays as the colour
 * comes back. It falls asleep again whenever the tab is hidden.
 *
 * Asleep is time away (frame-loop.js): the world stops, nothing grows or
 * counts down, and in a shared world the room counts you away. Nothing
 * else on the page can be pressed: the wake screen covers it, and keys go
 * no further than waking.
 *
 * It is made before the game loads, so a tap or key while it loads wakes
 * it at once (the game then opens awake); `attach()` hands it the game once
 * that is running and shows the wake screen after the first frames.
 * `enabled` false (browser tests, which drive the game directly) never
 * sleeps.
 *
 * Held (Watch, 2026-11-05), for one of three reasons the screen says: a
 * device with no world of its own gets the public Play screen, one
 * getting into a world waits ('joining'), and a
 * crystal shared world plays only while its
 * room hears you, so with no connection the game greys the same way, says
 * it's waiting to be back online, and stays so whatever is pressed until
 * the room answers (`together.paused`, looked at each frame by `rest`). A press
 * meanwhile still wakes the sound, so play goes straight on when the
 * connection is back. Held is time away too, and holds in browser tests. */

import { createAudio } from './audio.js';

const KEY_EVENTS = ['keydown', 'keyup', 'keypress'];
const LOCAL_HOSTS = ['localhost', '127.0.0.1'];

// Automated browser tests run without the sleep screen on local hosts, when
// joining a room directly (#join=), or when resuming a known test character.
export function isTestAutomation(win = window) {
  if (!win?.navigator?.webdriver) return false;
  const loc = win.location || {};
  if (LOCAL_HOSTS.includes(loc.hostname) || String(loc.hash || '').includes('join=')) return true;
  try {
    return !!win.localStorage?.getItem('mte.key');
  } catch {
    return false;
  }
}

// The sound and the sleep, made before the pictures load: iOS Safari wakes
// sound only inside a tap, so a tap while the game loads would otherwise be
// lost and the sound wait for another. The sound is made first, so it hears
// each press before the sleep does. Sound off is kept per browser and holds
// from the start (the hello stays silent too). Browser tests never see the
// game asleep unless they ask (?sleep).
export function createWaking(el, savedView, win = window) {
  const audio = createAudio({ muted: !savedView.sound });
  audio.wakeOn(el.canvas);
  const sleep = createSleep({
    root: win.document.documentElement,
    wake: el.wake,
    enabled: !isTestAutomation(win) || new URLSearchParams(win.location.search).has('sleep')
  });
  return { audio, sleep };
}
// Pressed on the way to something else (a screenshot, switching apps).
const MODIFIERS = new Set(['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Fn', 'OS']); // i18n-ok: key names

// Registered after the sound's own listener, so that runs first and wakes
// the sound with the key. While `stopped()`, keys go no further.
function stopKeys(stopped, rise, publicHeld) {
  for (const type of KEY_EVENTS) {
    window.addEventListener(
      type,
      (e) => {
        if (!stopped()) return;
        // The public screen is a real Play decision, not any stray key.
        // i18n-ok: key names and element id
        if (publicHeld() && (e.key === 'Tab' || e.target?.id === 'publicPrivacy')) return;
        e.stopImmediatePropagation();
        if (
          type === 'keydown' &&
          !e.repeat &&
          !MODIFIERS.has(e.key) &&
          (!publicHeld() || e.key === 'Enter' || e.key === ' ') // i18n-ok: key names
        )
          rise();
      },
      { capture: true }
    );
  }
}

// Why the world is held, or false: no connection to a crystal world's room,
// entering a world, or the public Play screen before joining.
function holdOf(game, together, visiting) {
  if (together.paused) return 'offline';
  if (!visiting(game.state)) return false;
  return together.joining ? 'joining' : together.publicIssue || 'public';
}

function bindWakeButton(wake, rise) {
  // A click wakes (on a phone it's the end of a tap, which iOS Safari
  // counts as the gesture that may start sound). The press that starts it
  // goes no further, so it can't also walk or gather.
  wake.addEventListener('click', (e) => {
    e.preventDefault();
    rise();
  });
  for (const type of [
    'pointerdown',
    'pointerup',
    'touchstart',
    'touchend',
    'mousedown',
    'contextmenu'
  ])
    wake.addEventListener(type, (e) => e.stopPropagation(), { passive: type.startsWith('touch') });
}

// While the game still loads there's no wake screen yet: a press anywhere
// wakes it, so it opens awake (the press woke the sound already).
function bindLoadingListeners(doc, { wakeEarly, hide, resize }) {
  for (const type of ['pointerup', 'touchend', 'click'])
    window.addEventListener(type, wakeEarly, { capture: true, passive: true });
  doc.addEventListener('visibilitychange', hide);
  window.addEventListener('resize', resize);
}

export function createSleep({ root, wake, enabled = true, doc = document }) {
  let asleep = enabled;
  let held = () => false; // why the world is held (below), or false
  let holding = false; // what the screen shows of `held`
  let shown = false; // the game is drawn, so the wake screen can show
  let micaAt = () => null; // where Mica stands on screen, in CSS pixels
  let playPublic = () => {};
  let onSleep = null,
    onWake = null;

  // The Zzz and the words go by Mica, wherever the camera has them.
  function place() {
    const at = micaAt();
    if (!at) return;
    wake.style.setProperty('--mica-x', at.x + 'px');
    wake.style.setProperty('--mica-y', at.y + 'px');
  }

  function show() {
    if (!shown) return;
    root.classList.add('asleep');
    wake.hidden = false;
    place();
  }

  function sleep() {
    if (asleep || !enabled) return;
    asleep = true;
    show();
    if (onSleep) onSleep();
  }

  function rise() {
    if (holding && holding.startsWith('public')) {
      asleep = false;
      playPublic();
      return;
    }
    if (!asleep) return;
    asleep = false;
    if (holding) return; // the screen stays until the room answers
    root.classList.remove('asleep');
    wake.hidden = true;
    if (onWake) onWake();
  }

  // The waiting screen goes up as the hold starts and comes down as it
  // ends (back to asleep if nobody pressed meanwhile).
  function check() {
    const now = held();
    if (now === holding) return;
    const was = holding;
    holding = now;
    wake.classList.toggle('held', !!now);
    wake.dataset.held = now || '';
    if (now && !was) {
      if (onSleep) onSleep();
      show();
    } else if (!now && !asleep) {
      root.classList.remove('asleep');
      wake.hidden = true;
      if (onWake) onWake();
    }
  }

  bindWakeButton(wake, rise);
  // Any key wakes too; asleep or held, keys do nothing else.
  stopKeys(
    () => asleep || holding,
    rise,
    () => typeof holding === 'string' && holding.startsWith('public')
  );
  bindLoadingListeners(doc, {
    wakeEarly: () => !shown && rise(),
    hide: () => doc.hidden && sleep(),
    resize: () => asleep && place()
  });

  return {
    get asleep() {
      return asleep || !!held();
    },
    // Each frame (frame-loop.js): whether the world stops, asleep or held.
    rest() {
      check();
      return asleep || !!held();
    },
    check,
    // The game is running. Asleep, nothing held carries over and Wiki
    // dozes; awake, the clock goes on from here and a shared world hears
    // you're back. The wake screen shows after the first frames, with Mica
    // where the camera put them.
    // `visiting(s)`: a world nobody keeps (storage.js), drawn behind the
    // public Play screen, or behind "Joining…" while a connection gets in.
    attach(parts) {
      const { game, cam, input, wiki, loop, together, look } = parts;
      const { visiting = () => false, frame = requestAnimationFrame } = parts;
      const wakeLook = () => {
        if (look?.ensureRig) look.ensureRig();
      };
      look?.onRigReady?.(() => loop.resume());
      micaAt = () => {
        const p = game.state.player;
        return cam.project(p.x, p.y, p.z);
      };
      onSleep = () => {
        input.release();
        input.releasePerfect();
        wiki.sleeping = true;
      };
      held = () => holdOf(game, together, visiting);
      playPublic = () => {
        wakeLook();
        together.joinPublic();
      };
      onWake = () => {
        wakeLook();
        wiki.sleeping = false;
        loop.resume();
        together.away(false);
      };
      wiki.sleeping = asleep;
      if (!asleep && !held()) wakeLook();
      frame(() =>
        frame(() => {
          shown = true;
          if (asleep || holding) show();
        })
      );
    },
    wake: rise,
    sleep
  };
}
