import CryptoJS from 'crypto-js';

/**
 * Generate HMAC-SHA256 signature for ShopeePay API requests
 * Per ShopeePay documentation, the signature is generated using:
 * - Request body JSON string as payload
 * - Client secret as the HMAC key
 * - Output as Base64 encoded string (not hex!)
 */
export function generateSignature(payload: object, secret: string): string {
  const jsonString = JSON.stringify(payload);
  const hmac = CryptoJS.HmacSHA256(jsonString, secret);
  // ShopeePay expects Base64 encoded signature, not hex
  return CryptoJS.enc.Base64.stringify(hmac);
}

/**
 * Verify signature from ShopeePay response
 * Used to validate responses and callbacks from ShopeePay
 * Signature is Base64 encoded HMAC-SHA256
 */
export function verifySignature(
  payload: object,
  signature: string,
  secret: string
): boolean {
  const expectedSignature = generateSignature(payload, secret);
  return expectedSignature === signature;
}

/**
 * Generate a unique request ID
 * Format: timestamp + random string
 */
export function generateRequestId(): string {
  const timestamp = Date.now();
  const randomPart = Math.random().toString(36).substring(2, 10);
  return `REQ_${timestamp}_${randomPart}`;
}

/**
 * Generate a unique payment reference ID
 * This should be unique per transaction
 */
export function generatePaymentReferenceId(): string {
  const timestamp = Date.now();
  const randomPart = Math.random().toString(36).substring(2, 12).toUpperCase();
  return `PAY_${timestamp}_${randomPart}`;
}
