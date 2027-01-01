// Sitewide notice under the header. It is in the prerendered HTML of every page.
const EmergencyNotice = () => (
  <p role="note" className="bg-red-700 px-4 py-1.5 text-center text-xs font-bold text-white sm:text-sm">
    For emergencies call{' '}
    <a href="tel:998" className="underline underline-offset-2">
      998
    </a>
    . SIMS provides non-emergency care at home, hotel or office.
  </p>
);

export default EmergencyNotice;
