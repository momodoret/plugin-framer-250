export interface FooterProps {
  /**
   * Variant
   * Friendly names map to internal IDs:
   *   "Desktop L" → CwsFJHwTM
   *   "Desktop" → CHWCP6Vpz
   *   "Phone" → BjHXoEuJB
   *   "Tablet" → B0E0oMPXT
   */
  variant?: 'Desktop L' | 'Desktop' | 'Phone' | 'Tablet' | 'CHWCP6Vpz' | 'CwsFJHwTM' | 'B0E0oMPXT' | 'BjHXoEuJB';
  /** Additional properties */
  [key: string]: unknown;
}
