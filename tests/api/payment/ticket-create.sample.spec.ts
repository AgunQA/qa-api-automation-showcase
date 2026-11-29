import { accessToken } from '../../../src/env';
import { expect, test } from '../../../src/fixture';
import { expectHttpStatus } from '../../../src/helper/shared/expect-http';
import { parseBody } from '../../../src/helper/shared/parse';
import {
  createTicketRequestSchema,
  createTicketResponseSchema,
  type CreateTicketRequest,
} from '../../../src/model/create-ticket';

/**
 * Illustrative happy-path pattern.
 * In production, cinema/schedule/seats come from prior API steps — never hardcoded IDs in .env.
 *
 * This sample is skipped by default so `npm test` stays green without a live host.
 */
test.describe('Payment · ticket create (sample)', () => {
  test.skip(true, 'Showcase sample — point config.json at a mock server to enable');

  test('create ticket returns transaction id and payment instruction', async ({
    paymentRepository,
  }) => {
    const payload: CreateTicketRequest = {
      cinema_id: 'CINEMA_DEMO',
      schedule_id: 'SCHEDULE_DEMO',
      seats: ['A1', 'A2'],
      edc_id: 'QRIS',
      amount: 100000,
    };

    await test.step('Validate request shape before send', async () => {
      createTicketRequestSchema.parse(payload);
    });

    const created = await test.step('POST public/ticket/create', async () => {
      return paymentRepository.createTicket(payload, accessToken);
    });

    await test.step('Assert HTTP + contract', async () => {
      expectHttpStatus(created.status, created.body, 200, 'ticket create returns HTTP 200');
      const body = parseBody(
        created.body,
        createTicketResponseSchema,
        'ticket create response matches contract',
      );
      expect(body.data.is_success, 'create is_success true').toBe(true);
      expect(body.data.transactionId, 'transactionId present').toBeTruthy();
    });
  });
});
