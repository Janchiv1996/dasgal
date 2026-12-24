// Every number and switch that can be tuned. Change behaviour here first, before touching code.
export const VERSION = '0.2.0';

// Server for accounts. null = progress stays on this device. See server/README.md
export const SERVER = null; // { url: 'https://xxxx.supabase.co', key: 'publishable key' }

export const SCORE = {
  done: 80,                 // a topic counts as finished here
  gain: [7, 6, 5],          // points for a right answer on level 1, 2, 3
  loss: 3,                  // points for a wrong answer, the same at every score
  levelFrom: [0, 35, 65],   // score at which level 1, 2, 3 problems start
  reopenAt: 60,             // score after a finished topic is forgotten
};

export const REVIEW = { days: [7, 21], problems: 3 };   // when a finished topic comes back
export const MISTAKE = { clearAfter: 3 };               // right answers in a row that remove a mistake
export const WEEK = { days: 5 };                        // practice days that fill the week tracker
