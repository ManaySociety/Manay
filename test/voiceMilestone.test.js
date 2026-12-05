import assert from 'node:assert/strict';
import test from 'node:test';

import {
  buildMilestoneMentionPayload,
  formatMilestoneReference,
} from '../src/services/voiceMilestoneService.js';

test('voice milestone references use configured role mentions', () => {
  assert.equal(
    formatMilestoneReference({
      hours: 100,
      label: 'Manay Insider',
      roleId: '1574369585350578187',
    }, 'hours'),
    '<@&1574369585350578187>',
  );
  assert.equal(
    formatMilestoneReference({
      hours: 200,
      label: 'Inner Circle',
      roleId: '1574685725839065108',
    }),
    '<@&1574685725839065108>',
  );
});

test('voice milestone reference falls back to tier text without a configured role', () => {
  assert.equal(
    formatMilestoneReference({ hours: 200, label: 'Inner Circle' }),
    'Inner Circle (200 jam)',
  );
});

test('voice milestone announcements ping the achieved and next milestone roles', () => {
  const payload = buildMilestoneMentionPayload(
    '1532814715821097158',
    { roleId: '111' },
    { roleId: '222' },
  );

  assert.equal(payload.content, '<@1532814715821097158> <@&111> <@&222>');
  assert.deepEqual(payload.allowedMentions, {
    parse: [],
    users: ['1532814715821097158'],
    roles: ['111', '222'],
  });
});

test('voice milestone test previews do not ping milestone roles', () => {
  const payload = buildMilestoneMentionPayload(
    '1532814715821097158',
    { roleId: '111' },
    { roleId: '222' },
    { isTest: true },
  );

  assert.equal(payload.content, '🧪 Ini preview pengumuman pesan voice milestone');
  assert.deepEqual(payload.allowedMentions, {
    parse: [],
    users: ['1532814715821097158'],
    roles: [],
  });
});
