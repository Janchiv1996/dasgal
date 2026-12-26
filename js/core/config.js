// Every number and switch that can be tuned. Change behaviour here first, before touching code.
export const VERSION = '0.13.1';

// Server for accounts. null = progress stays on this device. See server/README.md
// The student database (Supabase project shine-mongol-dasgal). This key is public by design; never put a secret key here.
// Inside a Claude artifact other addresses are blocked, so there the app works without accounts.
export const SERVER = /claude/.test(globalThis.location?.hostname) ? null : { url: 'https://twoyuuyoxitmdefoqwmv.supabase.co', key: 'sb_publishable_pStiufoeG0_9Sm1g5-ptRA_CGPWOCps' };

// Errors go to the server by themselves (js/data/errors.js), not from a computer where the site is being made or tested
export const ERRORS = { send: !!SERVER && !/^(localhost|127\.|$)/.test(globalThis.location?.hostname ?? ''), perVisit: 20, slow: 20000 };

// What is open without signing in: these pages, and the lesson and practice of these topics. all: true opens everything to everyone
export const GUEST = { all: false, pages: ['home', 'chem', 'bio', 'login', 'teacher', 'sounds', 'voice', 'debug'], topics: ['states', 'enzyme'] };

export const SCORE = {
  done: 80,                 // a topic counts as finished here
  gain: [7, 6, 5, 6],       // points for a right answer on level 1, 2, 3, 4. Level 4: long problems from content/hard/
  loss: 3,                  // points for a wrong answer, the same at every score
  levelFrom: [0, 25, 45, 62],   // score at which level 1, 2, 3, 4 problems start
  reopenAt: 60,             // score after a finished topic is forgotten
};

export const TYPED = { typed: 3, of: 4 };                // of every 4 problems with a number, 3 are typed and 1 has choices
export const REVIEW = { days: [7, 21], problems: 3 };   // when a finished topic comes back
export const MISTAKE = { clearAfter: 3 };               // right answers in a row that remove a mistake
export const STUCK = { giveUp: 3 };                    // wrong answers in a row before «give up». «Skip» is always there
export const WEEK = { days: 5 };                        // practice days that fill the week tracker

// the check at the end of a unit: how many problems, how many right for the scientist
export const CHECK = { problems: 10, pass: 8, long: 3 };      // long: how many of them may be level 4
