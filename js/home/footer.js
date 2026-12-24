// Bottom of the home page.
import { h } from '../core/h.js';
import { VERSION } from '../core/config.js';
import { drop } from '../ui/drop.js';
import { askReport } from '../ui/report.js';
import { T } from '../../content/text.js';

export default () => h('footer.bottom', h('div.in', drop('happy', { size: 70, talk: T.drop }), h('strong', T.app),
  h('nav', Object.entries(T.menu).map(([id, name]) => h('a', { href: '#' + id }, name)), h('a', { href: '#clips' }, T.clips.title), h('a', { href: '#login' }, T.login.title)),
  h('button.quiet', { type: 'button', onclick: () => askReport() }, T.report), h('small', VERSION)));
