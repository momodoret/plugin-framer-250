export interface NavigationProps {
  /**
   * Variant
   * Friendly names map to internal IDs:
   *   "Navigation mobile" → oPKpRVUxz
   *   "Navigation Open" → mN8jh0NXd
   *   "Navigation" → Ixlvz7SuN
   */
  variant?: 'Navigation mobile' | 'Navigation Open' | 'Navigation' | 'Ixlvz7SuN' | 'mN8jh0NXd' | 'oPKpRVUxz';
  /**
   * Click — pass as `d8IJqm5G0` not `click`.
   */
  d8IJqm5G0?: () => void;
  /** Additional properties */
  [key: string]: unknown;
}
