// Keeps progress in this browser. Works with no account and no internet.
// Each account gets its own drawer, so two students on one device do not mix.
const key = user => 'dasgal:' + (user || 'guest');

const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const drop = k => { try { localStorage.removeItem(k); } catch { /* storage is blocked */ } };

export const loadState = user => read(key(user));
export const saveState = (user, state) => write(key(user), state);
export const clearState = user => drop(key(user));

// the class, its assignments and closed units, as the server gave them last: they also count without internet
export const loadClass = user => read(key(user) + ':class');
export const saveClass = (user, mine) => write(key(user) + ':class', mine);

// answers waiting to be sent to the server
export const loadQueue = user => read(key(user) + ':queue') || [];
export const saveQueue = (user, list) => write(key(user) + ':queue', list.slice(-500));

// errors waiting to be sent
export const loadErrors = () => read('dasgal:errors') || [];
export const saveErrors = list => (list.length ? write('dasgal:errors', list.slice(-20)) : drop('dasgal:errors'));

export const loadSession = () => read('dasgal:session');
export const saveSession = s => (s ? write('dasgal:session', s) : drop('dasgal:session'));
