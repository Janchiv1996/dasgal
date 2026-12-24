# Server

Not switched on yet. The app works without it and keeps progress on the device.

1. `python3 tests/server.py` (tries schema.sql on a local database, with a student trying to read a classmate).
2. Run schema.sql on the project, deploy account.ts as the edge function `dasgal-account` with JWT check off.
3. Add the classes: `insert into dg_classes (id, teacher, code, goal) values ('10-1', '<teacher id>', 'ABC2345', 500);`
4. Put the address and the publishable key in js/core/config.js (`SERVER`), raise VERSION. Never the service key.

Forgotten password: `select private.dg_new_reset('student@mail');` gives a code for 2 days.
Class view: `select * from dg_class_report('10-1');` signed in as its teacher.
