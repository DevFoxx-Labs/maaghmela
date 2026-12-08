/**
 * Sending the OTP SMS. The provider is not chosen yet (owner-todo 2026-12-08: SMS provider +
 * DLT registration), so only two senders exist:
 *   - `console`: local development only. Prints a masked number and the code to the server
 *     console. Refused unless NODE_ENV=development and DB_ENV is local/test.
 *   - none: production with no provider configured → sign-in fails closed.
 * The real provider adapter (DLT template ID, sender ID) is added when the owner picks one;
 * it must time out (5 s) and never log the code.
 */
import { destructiveAllowed } from "../db/env.ts";
import { maskPhone } from "./identity.ts";

export class SmsNotConfigured extends Error {
  constructor() {
    super("No SMS provider configured");
    this.name = "SmsNotConfigured";
  }
}

export type SmsSender = (phoneE164: string, code: string) => Promise<void>;

export function smsSender(env: Record<string, string | undefined> = process.env): SmsSender {
  const provider = env.SMS_PROVIDER;
  if (provider === "console") {
    if (env.NODE_ENV !== "development" || !destructiveAllowed(env)) throw new SmsNotConfigured();
    return async (phone, code) => {
      console.info(`[dev sms] OTP for ${maskPhone(phone)}: ${code}`);
    };
  }
  throw new SmsNotConfigured();
}

export function smsConfigured(env: Record<string, string | undefined> = process.env): boolean {
  try {
    smsSender(env);
    return true;
  } catch {
    return false;
  }
}
