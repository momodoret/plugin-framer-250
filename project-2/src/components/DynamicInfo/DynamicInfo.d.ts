export interface DynamicinfoProps {
  /**
   * Variant
   * Friendly names map to internal IDs:
   *   "Dynamic Content" → JTM8558cH
   *   "Menu S Open" → wj516_GKe
   */
  variant?: 'Dynamic Content' | 'Menu S Open' | 'JTM8558cH' | 'wj516_GKe';
  /**
   * Image — pass as `hWeruCgcV` not `image`.
   */
  hWeruCgcV?: string;
  /**
   * Name — pass as `gfHjySeAg` not `name`.
   * @default "James Doe"
   */
  gfHjySeAg?: string;
  /**
   * Info — pass as `WJ254GjXB` not `info`.
   * @default "Designer"
   */
  WJ254GjXB?: string;
  /**
   * Click — pass as `lb23bGA1S` not `click`.
   */
  lb23bGA1S?: () => void;
  /** Additional properties */
  [key: string]: unknown;
}
