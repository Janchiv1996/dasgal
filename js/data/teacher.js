// What the teacher page asks the server for. The server checks that the class belongs to this teacher (server/teacher.sql).
import * as net from './online.js';
import { store } from './store.js';

const kept = {};                                         // class and days -> its numbers, for a minute
const me = async () => { const s = await net.session(); if (!s) throw Object.assign(new Error('login'), { code: 'login' }); store.user = s; return s; };
const forget = () => Object.keys(kept).forEach(k => delete kept[k]);

export const teacher = {
  classes: async () => net.teacherClasses(await me()),
  async data(cls, days, fresh) {
    const k = cls + '/' + days; if (!fresh && kept[k] && Date.now() - kept[k].at < 60000) return kept[k].data;
    const data = await net.teacherData(await me(), cls, days); kept[k] = { at: Date.now(), data }; return data;
  },
  become: async (code, name) => { const ok = await net.becomeTeacher(await me(), code, name); if (ok) store.mine = await net.myClass(store.user); return ok; },
  addTask: async t => { forget(); return net.addTask(await me(), t); },
  dropTask: async id => { forget(); return net.dropTask(await me(), id); },
  setClass: async c => { forget(); return net.setClass(await me(), c); },
  reset: async student => net.resetCode(await me(), student),
};
