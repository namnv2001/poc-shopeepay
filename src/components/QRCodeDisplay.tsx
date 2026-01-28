import { QRCodeSVG } from 'qrcode.react';
import { formatVND } from '../services/shopeepay';

interface QRCodeDisplayProps {
  qrContent: string | null;
  qrUrl: string | null;
  amount: number;
  paymentReferenceId: string | null;
}

export function QRCodeDisplay({
  qrContent,
  qrUrl,
  amount,
  paymentReferenceId,
}: QRCodeDisplayProps) {
  if (!qrContent && !qrUrl) {
    return null;
  }

  // Use qr_content if available, otherwise use qr_url
  const qrValue = qrContent || qrUrl || '';

  return (
    <div className="qr-display">
      <h2>🎯 Scan QR to Pay</h2>

      <div className="qr-container">
        <div className="qr-wrapper">
          <QRCodeSVG
            value={qrValue}
            size={250}
            level="H"
            includeMargin={true}
            bgColor="#ffffff"
            fgColor="#000000"
          />
        </div>

        <div className="qr-info">
          <div className="info-row">
            <span className="label">Amount:</span>
            <span className="value amount">{formatVND(amount)}</span>
          </div>

          {paymentReferenceId && (
            <div className="info-row">
              <span className="label">Reference ID:</span>
              <span className="value reference">{paymentReferenceId}</span>
            </div>
          )}
        </div>

        <p className="qr-instruction">
          Open <strong>ShopeePay</strong> or <strong>Shopee</strong> app and scan
          this QR code to complete payment
        </p>

        <div className="qr-timer">
          <span className="timer-icon">⏱️</span>
          QR code expires in 5 minutes
        </div>
      </div>
    </div>
  );
}
