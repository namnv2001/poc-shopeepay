import type { PaymentFlow, PlatformType } from '../types/shopeepay';
import { formatVND } from '../services/shopeepay';

interface PaymentFormProps {
  amount: number;
  flow: PaymentFlow;
  platformType: PlatformType;
  loading: boolean;
  onAmountChange: (amount: number) => void;
  onFlowChange: (flow: PaymentFlow) => void;
  onPlatformTypeChange: (platformType: PlatformType) => void;
  onSubmit: () => void;
  disabled: boolean;
}

export function PaymentForm({
  amount,
  flow,
  platformType,
  loading,
  onAmountChange,
  onFlowChange,
  onPlatformTypeChange,
  onSubmit,
  disabled,
}: PaymentFormProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form className="payment-form" onSubmit={handleSubmit}>
      <h2>💳 Payment Details</h2>

      <div className="form-group">
        <label htmlFor="amount">Amount (VND)</label>
        <input
          type="number"
          id="amount"
          value={amount || ''}
          onChange={(e) => onAmountChange(Number(e.target.value))}
          placeholder="Enter amount in VND"
          min="1000"
          step="1000"
        />
        {amount > 0 && (
          <span className="amount-preview">{formatVND(amount)}</span>
        )}
      </div>

      <div className="form-group">
        <label>Payment Flow</label>
        <div className="flow-selector">
          <label
            className={`flow-option ${flow === 'mpm' ? 'selected' : ''}`}
          >
            <input
              type="radio"
              name="flow"
              value="mpm"
              checked={flow === 'mpm'}
              onChange={() => onFlowChange('mpm')}
            />
            <div className="flow-content">
              <span className="flow-icon">📱</span>
              <span className="flow-title">MPM - Scan QR</span>
              <span className="flow-desc">For PC Web</span>
            </div>
          </label>

          <label
            className={`flow-option ${flow === 'jumpapp' ? 'selected' : ''}`}
          >
            <input
              type="radio"
              name="flow"
              value="jumpapp"
              checked={flow === 'jumpapp'}
              onChange={() => onFlowChange('jumpapp')}
            />
            <div className="flow-content">
              <span className="flow-icon">🚀</span>
              <span className="flow-title">Jump App</span>
              <span className="flow-desc">For Mobile Web/App</span>
            </div>
          </label>
        </div>
      </div>

      {flow === 'jumpapp' && (
        <div className="form-group">
          <label htmlFor="platformType">Platform Type</label>
          <select
            id="platformType"
            value={platformType}
            onChange={(e) => onPlatformTypeChange(e.target.value as PlatformType)}
            className="platform-select"
          >
            <option value="mweb">Mobile Web (mweb)</option>
            <option value="app">Mobile App (app)</option>
            <option value="pc">PC Web (pc)</option>
          </select>
        </div>
      )}

      <button
        type="submit"
        className="submit-button"
        disabled={disabled || loading || amount <= 0}
      >
        {loading ? (
          <>
            <span className="spinner"></span>
            Processing...
          </>
        ) : flow === 'mpm' ? (
          'Generate QR Code'
        ) : (
          'Create Order & Get Redirect URL'
        )}
      </button>

      {disabled && (
        <p className="warning-text">
          Please fill in all API configuration fields above
        </p>
      )}
    </form>
  );
}
