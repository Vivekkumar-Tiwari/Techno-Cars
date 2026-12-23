import React from 'react';
import {
  PiArrowsLeftRightDuotone,
  PiBankDuotone,
  PiCarProfileDuotone,
  PiFacebookLogoDuotone,
  PiInstagramLogoDuotone,
  PiKeyDuotone,
  PiSealCheckDuotone,
  PiShieldCheckDuotone,
  PiSparkleDuotone,
  PiStackDuotone,
  PiWrenchDuotone,
} from 'react-icons/pi';

export type ServiceIconName =
  | 'trading'
  | 'bank-dsa'
  | 'car-loans'
  | 'exchange'
  | 'new-cars'
  | 'insurance'
  | 'ppf'
  | 'existing-loan'
  | 'warranty'
  | 'service-advice';

interface ServiceIconProps {
  name: ServiceIconName;
  size?: number;
}

const ICON_COMPONENTS: Record<ServiceIconName, React.ComponentType<{ size?: number; className?: string }>> = {
  trading: PiCarProfileDuotone,
  'bank-dsa': PiBankDuotone,
  'car-loans': PiBankDuotone,
  exchange: PiArrowsLeftRightDuotone,
  'new-cars': PiSparkleDuotone,
  insurance: PiShieldCheckDuotone,
  ppf: PiStackDuotone,
  'existing-loan': PiKeyDuotone,
  warranty: PiSealCheckDuotone,
  'service-advice': PiWrenchDuotone,
};

export function ServiceIcon({ name, size = 48 }: ServiceIconProps): React.ReactElement {
  const Icon = ICON_COMPONENTS[name];

  return (
    <span className="relative inline-flex items-center justify-center">
      {/* Subtle 3D-feel metallic warm rim halo behind the duotone icon (no box background) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(252,231,204,0.22)_0%,rgba(199,134,97,0.08)_52%,rgba(0,0,0,0)_76%)] blur-md"
      />
      <Icon
        size={size}
        aria-hidden="true"
        className="relative text-[#E8BC91] drop-shadow-[0_1px_0_rgba(252,231,204,0.32)] drop-shadow-[0_8px_12px_rgba(0,0,0,0.75)] drop-shadow-[0_2px_8px_rgba(199,134,97,0.38)]"
      />
    </span>
  );
}

export function InstagramLineIcon(): React.ReactElement {
  return (
    <PiInstagramLogoDuotone
      size={20}
      aria-hidden="true"
      className="shrink-0 text-[#E8BC91] drop-shadow-[0_2px_6px_rgba(199,134,97,0.3)]"
    />
  );
}

export function FacebookLineIcon(): React.ReactElement {
  return (
    <PiFacebookLogoDuotone
      size={20}
      aria-hidden="true"
      className="shrink-0 text-[#E8BC91] drop-shadow-[0_2px_6px_rgba(199,134,97,0.3)]"
    />
  );
}
