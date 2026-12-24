// Which sound is played when. Files: assets/sounds/, made by tools/sounds.py. Listen and compare: #sounds
// BEST is the set everyone hears. A line: [file, how loud 0 to 1]
export const BEST = 'click';

const MOVE = { whoosh: ['whoosh-medium-soft.mp3', 0.34], swish: ['whoosh-fast-soft.mp3', 0.26], sad: ['give-up.mp3', 0.5] };      // the same in every set
export const SETS = {
  click: { name: 'Click', about: 'Short dry clicks. By measurement the closest to Brilliant: a tick of 3 thousandths of a second, at the same pitch.',
    tap: ['click-003.wav', 0.24], pick: ['click-002.wav', 0.26], check: ['click-button-firm.wav', 0.34], step: ['data-tick.wav', 0.14],
    open: ['click-toggle-on-medium.wav', 0.22], close: ['click-toggle-off-medium.wav', 0.22],
    right: ['notification-success-fanfare.mp3', 0.36], wrong: ['notification-failure-knock.mp3', 0.34], win: ['sting-playful-long.mp3', 0.42], ...MOVE },
  switch: { name: 'Switch', about: 'Deeper and longer, like a light switch or a good keyboard.',
    tap: ['click-toggle-medium.wav', 0.24], pick: ['click-toggle-on-firm.wav', 0.24], check: ['click-latch-firm.wav', 0.3], step: ['mechanical-switch-light.wav', 0.12],
    open: ['click-toggle-on-medium.wav', 0.24], close: ['click-toggle-off-medium.wav', 0.24],
    right: ['notification-success-soft.mp3', 0.36], wrong: ['notification-failure-minor.mp3', 0.34], win: ['sting-warm-short.mp3', 0.42], ...MOVE },
  bubble: { name: 'Bubble', about: 'Small water pops. They suit the drop, but they are softer than a click.',
    tap: ['pop-small-in.wav', 0.26], pick: ['pop-small-bubble.wav', 0.28], check: ['pop-medium-bubble.wav', 0.3], step: ['pop-small-out.wav', 0.12],
    open: ['pop-medium-in.wav', 0.26], close: ['pop-medium-out.wav', 0.26],
    right: ['notification-success-bubble.mp3', 0.36], wrong: ['notification-failure-wobble.mp3', 0.34], win: ['sting-playful-short.mp3', 0.42], ...MOVE },
};
// the names on the listening page
export const WHEN = { tap: 'Any button', pick: 'Choosing an answer', check: 'Check answer', step: 'Next line of a film', open: 'Opening a unit', close: 'Closing a unit', right: 'Right answer', wrong: 'Wrong answer', win: 'Topic finished', swish: 'Next problem or step', whoosh: 'New page', sad: 'Give up' };
