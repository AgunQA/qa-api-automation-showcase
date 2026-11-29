import type { APIRequestContext } from '@playwright/test';
import { readJson } from '../client/http';
import { appVersion, deviceUiid, paymentBaseURL } from '../env';
import type { CreateTicketRequest, CreateTicketResponse } from '../model/create-ticket';

export type ApiResult<T> = { status: number; body: T };

/**
 * HTTP-only repository. Assertions belong in the spec / helpers.
 */
export class PaymentRepository {
  constructor(private readonly request: APIRequestContext) {}

  private headers(accessToken: string): Record<string, string> {
    return {
      Authorization: `Bearer ${accessToken}`,
      'X-VERSION': appVersion,
      'X-DEVICE-UIID': deviceUiid,
      'X-Device-Type': 'web_desktop',
    };
  }

  async createTicket(
    payload: CreateTicketRequest,
    accessToken: string,
    options?: { omitAuthorization?: boolean },
  ): Promise<ApiResult<CreateTicketResponse>> {
    const headers = this.headers(accessToken || 'unused');
    if (options?.omitAuthorization) {
      delete headers.Authorization;
    }

    const response = await this.request.post(`${paymentBaseURL}public/ticket/create`, {
      headers,
      data: payload,
    });

    return {
      status: response.status(),
      body: await readJson<CreateTicketResponse>(response),
    };
  }
}
