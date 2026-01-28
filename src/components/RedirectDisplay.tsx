import { formatVND } from '../services/shopeepay';

interface RedirectDisplayProps {
  redirectUrlHttp: string | null;
  redirectUrlApp: string | null;
  amount: number;
  paymentReferenceId: string | null;
}

export function RedirectDisplay({
  redirectUrlHttp,
  redirectUrlApp,
  amount,
  paymentReferenceId,
}: RedirectDisplayProps) {
  if (!redirectUrlHttp && !redirectUrlApp) {
    return null;
  }

  const handleOpenUrl = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      alert('URL copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy URL:', err);
    }
  };

  return (
    <div className="redirect-display">
      <h2>🚀 Jump App Payment</h2>

      <div className="redirect-container">
        <div className="redirect-info">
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

        {redirectUrlHttp && (
          <div className="url-section">
            <h3>📱 Mobile Web URL</h3>
            <div className="url-box">
              <code className="url-text">{redirectUrlHttp}</code>
            </div>
            <div className="url-actions">
              <button
                className="action-button primary"
                onClick={() => handleOpenUrl(redirectUrlHttp)}
              >
                Open URL
              </button>
              <button
                className="action-button secondary"
                onClick={() => handleCopyUrl(redirectUrlHttp)}
              >
                Copy URL
              </button>
            </div>
          </div>
        )}

        {redirectUrlApp && (
          <div className="url-section">
            <h3>📲 App Deep Link</h3>
            <div className="url-box">
              <code className="url-text">{redirectUrlApp}</code>
            </div>
            <div className="url-actions">
              <button
                className="action-button primary"
                onClick={() => handleOpenUrl(redirectUrlApp)}
              >
                Open in App
              </button>
              <button
                className="action-button secondary"
                onClick={() => handleCopyUrl(redirectUrlApp)}
              >
                Copy Deep Link
              </button>
            </div>
          </div>
        )}

        <p className="redirect-instruction">
          Click the button above to redirect to <strong>ShopeePay</strong> and
          complete your payment
        </p>

        <div className="redirect-timer">
          <span className="timer-icon">⏱️</span>
          Order expires in 5 minutes
        </div>
      </div>
    </div>
  );
}
