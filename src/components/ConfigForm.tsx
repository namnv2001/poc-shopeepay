import type { ShopeePayConfig } from '../types/shopeepay';

interface ConfigFormProps {
  config: ShopeePayConfig;
  merchantExtId: string;
  storeExtId: string;
  onConfigChange: (config: ShopeePayConfig) => void;
  onMerchantExtIdChange: (id: string) => void;
  onStoreExtIdChange: (id: string) => void;
}

export function ConfigForm({
  config,
  merchantExtId,
  storeExtId,
  onConfigChange,
  onMerchantExtIdChange,
  onStoreExtIdChange,
}: ConfigFormProps) {
  return (
    <div className="config-form">
      <h2>🔐 API Configuration</h2>
      <p className="config-description">
        Enter your ShopeePay Sandbox credentials below
      </p>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="clientId">Client ID</label>
          <input
            type="text"
            id="clientId"
            value={config.clientId}
            onChange={(e) =>
              onConfigChange({ ...config, clientId: e.target.value })
            }
            placeholder="Enter your Client ID"
            autoComplete="off"
          />
        </div>

        <div className="form-group">
          <label htmlFor="secret">Secret Key</label>
          <input
            type="password"
            id="secret"
            value={config.secret}
            onChange={(e) =>
              onConfigChange({ ...config, secret: e.target.value })
            }
            placeholder="Enter your Secret Key"
            autoComplete="off"
          />
        </div>

        <div className="form-group">
          <label htmlFor="merchantExtId">Merchant Ext ID</label>
          <input
            type="text"
            id="merchantExtId"
            value={merchantExtId}
            onChange={(e) => onMerchantExtIdChange(e.target.value)}
            placeholder="e.g., MERCHANT_001"
            autoComplete="off"
          />
        </div>

        <div className="form-group">
          <label htmlFor="storeExtId">Store Ext ID</label>
          <input
            type="text"
            id="storeExtId"
            value={storeExtId}
            onChange={(e) => onStoreExtIdChange(e.target.value)}
            placeholder="e.g., STORE_001"
            autoComplete="off"
          />
        </div>
      </div>

      <div className="config-note">
        <strong>Note:</strong> These credentials are stored in memory only and
        will be cleared when you refresh the page.
      </div>
    </div>
  );
}
