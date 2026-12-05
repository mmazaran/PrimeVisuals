// Cal.com booking helpers. The embed script itself is loaded in index.html.
export const CAL_LINK = 'primevisuals/30min';
export const CAL_NAMESPACE = '30min';
export const CAL_CONFIG = { layout: 'month_view', theme: 'dark' };

const getCalNs = () => {
  const Cal = (window as any).Cal;
  return Cal && Cal.ns ? Cal.ns[CAL_NAMESPACE] : undefined;
};

// Opens the Cal.com booking calendar as a popup over the current page.
// Optional notes (e.g. the package someone picked) are prefilled in the booking form.
export const openCalPopup = (notes?: string) => {
  const cal = getCalNs();
  if (cal) {
    const config = typeof notes === 'string' ? { ...CAL_CONFIG, notes } : CAL_CONFIG;
    cal('modal', { calLink: CAL_LINK, config });
  } else {
    // Fallback if the embed script failed to load (e.g. blocked by an extension)
    window.open(`https://cal.com/${CAL_LINK}`, '_blank', 'noopener,noreferrer');
  }
};
