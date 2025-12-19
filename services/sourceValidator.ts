
export type ValidationStatus = 'Verified' | 'Ufficial' | 'Unverified' | 'Warning';

interface ValidationResult {
    status: ValidationStatus;
    reason: string;
    icon?: string;
}

const OFFICIAL_DOMAINS = [
    '.gov',
    '.org',
    'clerk.org',
    'mcrecords.net',
    'miamidade.gov',
    'broward.org',
    'pbcgov.com',
    'myorangeclerk.com',
    'hillsclerk.com',
    'sunbiz.org',
    'sec.gov',
    'leagle.com',
    'opencorporates.com'
];

export const validateSource = (url: string): ValidationResult => {
    try {
        const uri = new URL(url);
        const domain = uri.hostname.toLowerCase();

        const isOfficial = OFFICIAL_DOMAINS.some(d => domain.endsWith(d));
        if (isOfficial) {
            if (domain.endsWith('.gov') || domain.includes('clerk') || domain.includes('sunbiz')) {
                return { status: 'Verified', reason: 'Official Government/Clerk Source', icon: '✅' };
            }
            return { status: 'Ufficial', reason: 'Trusted Legal/Corporate Database', icon: '🏛️' };
        }

        if (domain.includes('news') || domain.includes('daily')) {
            return { status: 'Unverified', reason: 'Media/News Report (Requires Cross-Ref)', icon: '📰' };
        }

        return { status: 'Warning', reason: 'Third-party or Unverified Domain', icon: '⚠️' };
    } catch (e) {
        return { status: 'Warning', reason: 'Invalid URL Format', icon: '❌' };
    }
};
