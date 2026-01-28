// ShopeePay API Types based on PGW 4.6.0 documentation

// Common types
export interface ShopeePayConfig {
  clientId: string;
  secret: string;
}

export interface ShopeePayHeaders {
  'Content-Type': string;
  'X-Airpay-ClientId': string;
  'X-Airpay-Req-H': string; // Signature
}

// Transaction status codes (used in API Notify)
export const TransactionStatus = {
  PROCESSING: 1,
  SUCCESS: 2,
  CANCELLED: 3,
  FAILED: 4,
} as const;

export type TransactionStatusType =
  (typeof TransactionStatus)[keyof typeof TransactionStatus];

// Payment methods
export const PaymentMethod = {
  MPM_DYNAMIC: 2,
  CPM: 4,
  JUMP_APP: 16,
  ACCOUNT_LINKING: 128,
} as const;

export type PaymentMethodType =
  (typeof PaymentMethod)[keyof typeof PaymentMethod];

// Payment channels
export const PaymentChannel = {
  WALLET_BALANCE: 1,
  CREDIT_CARD: 2,
  LINKED_BANK_ACCOUNT: 3,
} as const;

export type PaymentChannelType =
  (typeof PaymentChannel)[keyof typeof PaymentChannel];

// Promotion types
export const PromotionType = {
  COINS: 1,
  CASHBACK: 2,
  DISCOUNT: 3,
} as const;

export type PromotionTypeType =
  (typeof PromotionType)[keyof typeof PromotionType];

// Create Dynamic QR Request (MPM Flow)
export interface CreateDynamicQRRequest {
  request_id: string;
  merchant_ext_id: string;
  store_ext_id: string;
  amount: number; // Amount in cents (multiply by 100)
  currency: string; // Currency code, e.g., "VND"
  payment_reference_id: string;
  validity_period?: number; // QR validity in seconds, default varies
  additional_info?: string;
  promo_ids?: string;
}

// Create Dynamic QR Response
export interface CreateDynamicQRResponse {
  errcode: number;
  debug_msg?: string;
  qr_url?: string;
  qr_content?: string;
  payment_reference_id?: string;
  request_id?: string;
  signature?: string;
}

// Platform types for Create Order
export type PlatformType = 'app' | 'pc' | 'mweb';

// Create Order Request (Jump App Flow)
export interface CreateOrderRequest {
  request_id: string;
  merchant_ext_id: string;
  store_ext_id: string;
  amount: number; // Amount in cents (multiply by 100)
  currency: string; // Currency code, e.g., "VND"
  payment_reference_id: string;
  return_url: string; // URL to redirect back after payment
  additional_info?: string;
  promo_ids?: string;
  validity_period?: number;
  platform_type?: PlatformType; // 'app' | 'pc' | 'mweb'
}

// Create Order Response
export interface CreateOrderResponse {
  errcode: number;
  debug_msg?: string;
  redirect_url_http?: string; // For mobile web
  redirect_url_app?: string; // For mobile app (deeplink)
  payment_reference_id?: string;
  request_id?: string;
  signature?: string;
}

// Check Transaction Status Request
export interface CheckTransactionStatusRequest {
  request_id: string;
  merchant_ext_id: string;
  store_ext_id: string;
  payment_reference_id: string;
  transaction_type: number;
}

// Check Transaction Status Response
export interface CheckTransactionStatusResponse {
  errcode: number;
  debug_msg?: string;
  payment_reference_id?: string;
  transaction_status?: TransactionStatusType;
  amount?: number;
  user_id_hash?: string;
  payment_channel?: PaymentChannelType;
  signature?: string;
}

// Notify Transaction Status (Callback from ShopeePay)
export interface NotifyTransactionStatusRequest {
  merchant_ext_id: string;
  store_ext_id: string;
  payment_reference_id: string;
  reference_id: string;
  transaction_status: TransactionStatusType;
  amount: number;
  user_id_hash?: string;
  payment_channel?: PaymentChannelType;
  signature: string;
}

// Error codes mapping
export const ShopeePayErrorCodes: Record<number, string> = {
  [-2]: 'A server dropped the connection',
  [-1]: 'A server error occurred',
  0: 'Success',
  1: 'Request parameters error, such as missing mandatory parameters',
  2: 'Permission denied',
  4: 'Merchant/store/transaction not found',
  5: 'Payment processing, use Notify Transaction Status or Check Transaction Status for updated payment status',
  6: 'The user making the payment has not completed wallet activation',
  7: 'Expired',
  9: "User's account is banned",
  11: 'Duplicate request/transaction',
  15: 'Payment amount exceeded limit',
  24: "User's account is frozen",
  42: 'Insufficient balance',
  101: 'User wallet limit exceeded',
  102: 'User wallet limit exceeded',
  103: 'User exceeded daily payment limit',
  104: 'User wallet limit exceeded',
  105: 'Authorisation code is invalid',
  121: 'Client attempts to update completed transaction',
  126: 'User transaction limit reached',
  140: 'User wallet limit exceeded',
  150: 'Active linking count threshold reached',
  301: 'Invalid payment code or QR content',
  303: 'Merchant is trying to make payment to their own user account',
  304: 'Refund cannot be processed due to payment exceeding validity period',
  305: 'Merchant invalid',
  452: 'Unable to invalidate order as payment_ref_id cannot be found',
  601: 'Request to refund a payment transaction does not meet rules',
  602: 'Request to refund a payment transaction is unsuccessful',
  627: 'Invalid promo_ids',
  1001: 'User is not allowed to make the transaction',
  1002: 'This service is currently under maintenance',
};

// Helper function to get error message
export function getErrorMessage(errcode: number): string {
  return ShopeePayErrorCodes[errcode] || `Unknown error code: ${errcode}`;
}

// Payment flow type
export type PaymentFlow = 'mpm' | 'jumpapp';

// UI State for the application
export interface PaymentState {
  flow: PaymentFlow;
  amount: number;
  loading: boolean;
  error: string | null;
  qrUrl: string | null;
  qrContent: string | null;
  redirectUrl: string | null;
  paymentReferenceId: string | null;
}
