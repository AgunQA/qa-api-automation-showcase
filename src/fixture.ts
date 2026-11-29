import { test as base, expect } from '@playwright/test';
import { PaymentRepository } from './repository/payment.repository';

type ShowcaseFixtures = {
  paymentRepository: PaymentRepository;
};

export const test = base.extend<ShowcaseFixtures>({
  paymentRepository: async ({ request }, use) => {
    await use(new PaymentRepository(request));
  },
});

export { expect };
