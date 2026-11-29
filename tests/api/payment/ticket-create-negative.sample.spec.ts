import { expect, test } from '../../../src/fixture';
import type { CreateTicketRequest } from '../../../src/model/create-ticket';

/**
 * Illustrative negative pattern: missing Authorization must be rejected.
 * Skipped by default (no live host in this public showcase).
 */
test.describe('Payment · ticket create negative (sample)', () => {
  test.skip(true, 'Showcase sample — point config.json at a mock server to enable');

  test('create without bearer token is rejected', async ({ paymentRepository }) => {
    const payload: CreateTicketRequest = {
      cinema_id: 'CINEMA_DEMO',
      schedule_id: 'SCHEDULE_DEMO',
      seats: ['A1'],
      edc_id: 'QRIS',
      amount: 50000,
    };

    const created = await test.step('POST create without Authorization', async () => {
      return paymentRepository.createTicket(payload, '', { omitAuthorization: true });
    });

    await test.step('Expect client/auth error', async () => {
      expect(
        [401, 403, 400].includes(created.status),
        `unauthorized create should fail, got ${created.status} body=${JSON.stringify(created.body)}`,
      ).toBe(true);
    });
  });
});
