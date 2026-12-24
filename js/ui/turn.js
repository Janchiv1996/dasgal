// Only one thing plays at a time. Whoever starts calls myTurn(stop): the one that played before is stopped.
let stopLast = null;
export function myTurn(stop) { if (stopLast && stopLast !== stop) stopLast(); stopLast = stop; }
