import type {
  ShopeePayConfig,
  CreateDynamicQRRequest,
  CreateDynamicQRResponse,
  CreateOrderRequest,
  CreateOrderResponse,
} from '../types/shopeepay';
import { getErrorMessage } from '../types/shopeepay';
import {
  generateSignature,
  generateRequestId,
  generatePaymentReferenceId,
} from '../utils/signature';

// ShopeePay Sandbox API Base URL
// In development: use Vite proxy to avoid CORS
// In production (GitHub Pages): call API directly (may have CORS restrictions)
// [*inferred URL - actual sandbox URL may differ*]
const API_BASE_URL = import.meta.env.DEV
  ? '/api/shopeepay' // Proxied through Vite in dev
  : 'https://api.uat.wallet.airpay.vn'; // Direct API in production

/**
 * Create Dynamic QR for MPM Flow (PC Web)
 * Per ShopeePay documentation section 2.1
 */
export async function createDynamicQR(
  config: ShopeePayConfig,
  amountVND: number,
  merchantExtId: string,
  storeExtId: string,
  additionalInfo?: string
): Promise<CreateDynamicQRResponse> {
  const requestId = generateRequestId();
  const paymentReferenceId = generatePaymentReferenceId();

  // Amount must be multiplied by 100 per ShopeePay spec
  const amount = Math.round(amountVND * 100);

  const requestBody: CreateDynamicQRRequest = {
    request_id: requestId,
    merchant_ext_id: merchantExtId,
    store_ext_id: storeExtId,
    amount: amount,
    currency: 'VND',
    payment_reference_id: paymentReferenceId,
    validity_period: 300, // 5 minutes validity
    ...(additionalInfo && { additional_info: additionalInfo }),
  };

  const signature = generateSignature(requestBody, config.secret);

  const response = await fetch(`${API_BASE_URL}/v3/merchant-host/qr/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Airpay-ClientId': config.clientId,
      'X-Airpay-Req-H': signature,
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: CreateDynamicQRResponse = await response.json();

  if (data.errcode !== 0) {
    throw new Error(getErrorMessage(data.errcode));
  }

  return data;
}

/**
 * Create Order for Jump App Flow (Mobile Web/App)
 * Per ShopeePay documentation section 2.2
 */
export async function createOrder(
  config: ShopeePayConfig,
  amountVND: number,
  merchantExtId: string,
  storeExtId: string,
  returnUrl: string,
  platformType: 'app' | 'pc' | 'mweb' = 'mweb',
  additionalInfo?: string
): Promise<CreateOrderResponse> {
  const requestId = generateRequestId();
  const paymentReferenceId = generatePaymentReferenceId();

  // Amount must be multiplied by 100 per ShopeePay spec
  const amount = Math.round(amountVND * 100);

  const requestBody: CreateOrderRequest = {
    request_id: requestId,
    merchant_ext_id: merchantExtId,
    store_ext_id: storeExtId,
    amount: amount,
    currency: 'VND',
    payment_reference_id: paymentReferenceId,
    return_url: returnUrl,
    platform_type: platformType,
    validity_period: 300, // 5 minutes validity
    ...(additionalInfo && { additional_info: additionalInfo }),
  };

  const signature = generateSignature(requestBody, config.secret);

  const response = await fetch(`${API_BASE_URL}/v3/merchant-host/order/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Airpay-ClientId': config.clientId,
      'X-Airpay-Req-H': signature,
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data: CreateOrderResponse = await response.json();

  if (data.errcode !== 0) {
    throw new Error(getErrorMessage(data.errcode));
  }

  return data;
}

/**
 * Helper to format amount for display
 */
export function formatVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
}
