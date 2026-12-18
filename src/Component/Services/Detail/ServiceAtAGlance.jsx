// At-a-glance table and question headings for the money pages (data: src/data/moneyPages.js).
// Plain markup, no reveal animation, so the table and answers are readable in the raw HTML.
const ServiceAtAGlance = ({ page }) => {
  if (!page) return null;

  return (
    <section className="w-full bg-[#FAFBFD] px-6 py-20 font-sans antialiased lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="mb-6 text-2xl font-black tracking-tight text-brand-dark sm:text-3xl">
            {page.serviceTitle} in Dubai at a glance
          </h2>
          <table className="w-full overflow-hidden rounded-3xl border border-slate-200 bg-white text-left text-sm">
            <tbody>
              {page.rows.map((row) => (
                <tr key={row.label} className="border-b border-slate-100 last:border-b-0">
                  <th scope="row" className="w-32 bg-slate-50 px-5 py-4 align-top font-black text-brand-dark">
                    {row.label}
                  </th>
                  <td className={`px-5 py-4 ${row.label === 'Emergencies' ? 'font-bold text-red-700' : 'text-slate-600'}`}>
                    {row.href ? (
                      <a href={row.href} className="font-bold text-brand-accent hover:underline" target="_blank" rel="noopener noreferrer">
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-8 lg:col-span-7">
          {page.questions.map((item) => (
            <div key={item.question}>
              <h2 className="mb-2 text-xl font-black tracking-tight text-brand-dark">{item.question}</h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceAtAGlance;
