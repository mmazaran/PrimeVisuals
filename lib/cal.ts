// Cal.com booking helpers. The embed script itself is loaded in index.html.
export const CAL_LINK = 'primevisuals/30min';
export const CAL_NAMESPACE = '30min';
export const CAL_CONFIG = { layout: 'month_view', theme: 'dark' };

const getCalNs = () => {
  const Cal = (window as any).Cal;
  return Cal && Cal.ns ? Cal.ns[CAL_NAMESPACE] : undefined;
};

// Opens the Cal.com booking calendar as a popup over the current page.
export const openCalPopup = () => {
  const cal = getCalNs();
  if (cal) {
    cal('modal', { calLink: CAL_LINK, config: CAL_CONFIG });
  } else {
    // Fallback if the embed script failed to load (e.g. blocked by an extension)
    window.open(`https://cal.com/${CAL_LINK}`, '_blank', 'noopener,noreferrer');
  }
};

// Renders the Cal.com booking calendar inside the given element.
export const mountCalInline = (element: HTMLElement) => {
  const cal = getCalNs();
  if (!cal) return false;
  cal('inline', { elementOrSelector: element, calLink: CAL_LINK, config: CAL_CONFIG });
  return true;
};
