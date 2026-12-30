import { getServiceQuickFacts } from '../../../data/serviceQuickFacts';

const ServiceQuickFacts = ({ slug, what }) => {
  const facts = getServiceQuickFacts(slug, what);
  return (
    <section aria-labelledby="quick-facts-title" className="bg-white px-6 py-12 lg:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 id="quick-facts-title" className="mb-5 text-2xl font-black text-brand-dark sm:text-3xl">
          {what}: quick facts
        </h2>
        <div className="overflow-hidden rounded-3xl border border-slate-200">
          <table className="w-full text-left text-sm sm:text-base">
            <tbody>
              {facts.map((fact) => (
                <tr key={fact.label} className="border-b border-slate-100 last:border-0">
                  <th scope="row" className="w-36 bg-[#F5F8FA] px-5 py-3 font-bold text-brand-dark sm:w-48">
                    {fact.label}
                  </th>
                  <td className={`px-5 py-3 ${fact.urgent ? 'font-bold text-red-700' : 'text-slate-600'}`}>
                    {fact.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ServiceQuickFacts;
