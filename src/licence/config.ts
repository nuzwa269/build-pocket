/**
 * Everything about the licence that may change is here.
 * `prefix` and `publicKey` come from the product's licence kit (js/license-config.mjs) made by Coachpro Key Studio.
 * The public key can only check keys, never make them, so it is safe in a public repository. Never put a private key here.
 * While either of the two is empty there is no trial, no key and no lock: the app is open for everyone.
 */
export interface LicenceConfig {
  prefix: string; publicKey: string;
  /** Free days from the first opening of a version that has the two values above. The first day counts. 0 asks for a key at once. */
  trialDays: number;
  /** What happens without a valid key after the trial. 'lock': the licence screen stands in for the app. 'remind': the app stays open and shows a reminder. */
  afterTrial: 'lock' | 'remind';
  /** A phone number or name shown beside the device code. Everyone who opens the app can read it. Empty shows nothing. */
  contact: string;
  /** No device can honestly show an earlier date than this. A clock that fell back to an old date is read as this day. */
  since: string;
}
export const LICENCE: LicenceConfig = { prefix: 'BPK', publicKey: '2eef2ccdcdb70d0dda04de195a5d32d51de367b7ebd6f8fc7ec58f4f3dcb1f5c', trialDays: 14, afterTrial: 'lock', contact: '', since: '2026-12-22' };
