// What a visitor may open without signing in. The lists are GUEST in js/core/config.js
//   mayOpen('lesson', 'moles')   false: the sign-in page comes in its place (js/main.js)
import { GUEST, SERVER } from '../core/config.js';

const everything = GUEST.all || !SERVER;                       // with no server there is nowhere to sign in
export const freeTopics = everything ? null : GUEST.topics;    // null: no limits
export const topicFree = topic => everything || GUEST.topics.includes(topic);
export const mayOpen = (page, topic) => everything || GUEST.pages.includes(page) || (['lesson', 'practice', 'fix'].includes(page) && topicFree(topic));
