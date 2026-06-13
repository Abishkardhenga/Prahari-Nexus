// Government-Grade Design System for Nepal Police Intelligence Platform

export const colors = {
  // Neutral Base (Light Mode Only)
  background: {
    primary: '#FFFFFF',
    secondary: '#F8F9FA',
    tertiary: '#F1F3F5',
    border: '#E9ECEF',
  },

  // Authority Colors
  primary: {
    DEFAULT: '#1E3A5F', // Deep Navy Blue (Trust, Authority)
    light: '#2C4F7C',
    dark: '#152B47',
    subtle: '#E8EDF3',
  },

  // Status Colors (Muted, Professional)
  status: {
    verified: '#2F6B4F',    // Muted Green (Verification)
    warning: '#B8860B',     // Dark Amber (Warnings)
    critical: '#8B3A3A',    // Muted Red (Critical)
    pending: '#5B6B7D',     // Neutral Gray (Pending)
    linked: '#3A5F7D',      // Steel Blue (Linked)
  },

  // Text Hierarchy
  text: {
    primary: '#212529',
    secondary: '#495057',
    tertiary: '#6C757D',
    disabled: '#ADB5BD',
    inverse: '#FFFFFF',
  },

  // Semantic Colors
  border: {
    light: '#DEE2E6',
    DEFAULT: '#CED4DA',
    strong: '#ADB5BD',
  },
};

export const typography = {
  // Professional, institutional fonts
  fontFamily: {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", sans-serif',
    mono: '"SF Mono", "Consolas", "Monaco", monospace',
  },

  // Clear hierarchy
  fontSize: {
    xs: '0.75rem',      // 12px - Labels, meta
    sm: '0.875rem',     // 14px - Body, secondary
    base: '1rem',       // 16px - Body text
    lg: '1.125rem',     // 18px - Subheadings
    xl: '1.25rem',      // 20px - Section headers
    '2xl': '1.5rem',    // 24px - Page titles
    '3xl': '1.875rem',  // 30px - Main headers
  },

  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },

  lineHeight: {
    tight: '1.25',
    normal: '1.5',
    relaxed: '1.75',
  },
};

export const spacing = {
  // Grid-based spacing for structured layouts
  unit: '4px',
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  '2xl': '32px',
  '3xl': '48px',
};

export const layout = {
  // Minimal border radius (not playful)
  borderRadius: {
    none: '0',
    sm: '2px',
    DEFAULT: '4px',
    md: '6px',
  },

  // Strong borders for separation
  borderWidth: {
    DEFAULT: '1px',
    medium: '2px',
    thick: '3px',
  },

  // Structured shadows (not soft/playful)
  shadow: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    md: '0 2px 4px 0 rgba(0, 0, 0, 0.08)',
    strong: '0 2px 8px 0 rgba(0, 0, 0, 0.12)',
  },
};

// Component-specific styles
export const components = {
  badge: {
    verified: `bg-green-50 text-green-800 border border-green-200`,
    warning: `bg-amber-50 text-amber-900 border border-amber-200`,
    critical: `bg-red-50 text-red-900 border border-red-200`,
    pending: `bg-gray-50 text-gray-700 border border-gray-200`,
    linked: `bg-blue-50 text-blue-900 border border-blue-200`,
  },

  button: {
    primary: `bg-[#1E3A5F] text-white border border-[#1E3A5F] hover:bg-[#152B47]`,
    secondary: `bg-white text-[#1E3A5F] border border-[#1E3A5F] hover:bg-[#F8F9FA]`,
    ghost: `bg-transparent text-[#495057] border border-[#DEE2E6] hover:bg-[#F8F9FA]`,
  },

  card: {
    default: `bg-white border border-[#DEE2E6] shadow-sm`,
    elevated: `bg-white border border-[#DEE2E6] shadow-md`,
    interactive: `bg-white border border-[#DEE2E6] shadow-sm hover:border-[#1E3A5F] hover:shadow-md`,
  },

  table: {
    header: `bg-[#F8F9FA] text-[#212529] font-semibold border-b-2 border-[#DEE2E6]`,
    row: `border-b border-[#E9ECEF] hover:bg-[#F8F9FA]`,
    cell: `text-[#495057]`,
  },
};

// Status indicators
export const statusConfig = {
  OPEN: { label: 'Open', color: 'pending', icon: 'circle' },
  UNDER_INVESTIGATION: { label: 'Under Investigation', color: 'warning', icon: 'alert' },
  LINKED: { label: 'Linked', color: 'linked', icon: 'link' },
  VERIFIED: { label: 'Verified', color: 'verified', icon: 'check' },
  CLOSED: { label: 'Closed', color: 'critical', icon: 'x' },
};

// Entity type styling
export const entityTypes = {
  person: { label: 'Person', color: 'bg-blue-50 text-blue-900 border-blue-200' },
  phone: { label: 'Phone', color: 'bg-green-50 text-green-900 border-green-200' },
  account: { label: 'Account', color: 'bg-purple-50 text-purple-900 border-purple-200' },
  bank: { label: 'Bank', color: 'bg-amber-50 text-amber-900 border-amber-200' },
  location: { label: 'Location', color: 'bg-red-50 text-red-900 border-red-200' },
  organization: { label: 'Organization', color: 'bg-indigo-50 text-indigo-900 border-indigo-200' },
};
