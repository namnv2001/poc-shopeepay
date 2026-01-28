import { useState } from 'react';
import { ConfigForm } from './components/ConfigForm';
import { PaymentForm } from './components/PaymentForm';
import { QRCodeDisplay } from './components/QRCodeDisplay';
import { RedirectDisplay } from './components/RedirectDisplay';
import { createDynamicQR, createOrder } from './services/shopeepay';
import type {
  ShopeePayConfig,
  PaymentFlow,
  PlatformType,
  CreateDynamicQRResponse,
  CreateOrderResponse,
} from './types/shopeepay';
import './App.css';

function App() {
  // Config state
  const [config, setConfig] = useState<ShopeePayConfig>({
    clientId: '',
    secret: '',
  });
  const [merchantExtId, setMerchantExtId] = useState('');
  const [storeExtId, setStoreExtId] = useState('');

  // Payment state
  const [amount, setAmount] = useState<number>(0);
  const [flow, setFlow] = useState<PaymentFlow>('mpm');
  const [platformType, setPlatformType] = useState<PlatformType>('mweb');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Result state
  const [qrResult, setQrResult] = useState<CreateDynamicQRResponse | null>(
    null
  );
  const [orderResult, setOrderResult] = useState<CreateOrderResponse | null>(
    null
  );

  const isConfigValid =
    config.clientId.trim() !== '' &&
    config.secret.trim() !== '' &&
    merchantExtId.trim() !== '' &&
    storeExtId.trim() !== '';

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setQrResult(null);
    setOrderResult(null);

    try {
      if (flow === 'mpm') {
        const result = await createDynamicQR(
          config,
          amount,
          merchantExtId,
          storeExtId
        );
        setQrResult(result);
      } else {
        const returnUrl = window.location.origin;
        const result = await createOrder(
          config,
          amount,
          merchantExtId,
          storeExtId,
          returnUrl,
          platformType
        );
        setOrderResult(result);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setQrResult(null);
    setOrderResult(null);
    setError(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">
          <span className="logo-icon">🧧</span>
          <h1>ShopeePay PoC</h1>
        </div>
        <p className="subtitle">Payment Gateway Integration Demo</p>
        <span className="env-badge">Sandbox</span>
      </header>

      <main className="app-main">
        <div className="container">
          <ConfigForm
            config={config}
            merchantExtId={merchantExtId}
            storeExtId={storeExtId}
            onConfigChange={setConfig}
            onMerchantExtIdChange={setMerchantExtId}
            onStoreExtIdChange={setStoreExtId}
          />

          <PaymentForm
            amount={amount}
            flow={flow}
            platformType={platformType}
            loading={loading}
            onAmountChange={setAmount}
            onFlowChange={(newFlow) => {
              setFlow(newFlow);
              handleReset();
            }}
            onPlatformTypeChange={setPlatformType}
            onSubmit={handleSubmit}
            disabled={!isConfigValid}
          />

          {error && (
            <div className="error-banner">
              <span className="error-icon">⚠️</span>
              <span className="error-text">{error}</span>
              <button className="error-dismiss" onClick={() => setError(null)}>
                ×
              </button>
            </div>
          )}

          {flow === 'mpm' && qrResult && (
            <QRCodeDisplay
              qrContent={qrResult.qr_content || null}
              qrUrl={qrResult.qr_url || null}
              amount={amount}
              paymentReferenceId={qrResult.payment_reference_id || null}
            />
          )}

          {flow === 'jumpapp' && orderResult && (
            <RedirectDisplay
              redirectUrlHttp={orderResult.redirect_url_http || null}
              redirectUrlApp={orderResult.redirect_url_app || null}
              amount={amount}
              paymentReferenceId={orderResult.payment_reference_id || null}
            />
          )}

          {(qrResult || orderResult) && (
            <button className="reset-button" onClick={handleReset}>
              Create New Payment
            </button>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>
          ShopeePay Payment Gateway API v4.6.0 • For testing purposes only
        </p>
      </footer>
    </div>
  );
}

export default App;
