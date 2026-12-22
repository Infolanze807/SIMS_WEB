import React from 'react';
import AnimateInView from '../AnimateInView';

const ServiceDetailCompare = ({ title, intro, columns = [], rows = [] }) => {
  if (!title || !rows.length) return null;

  return (
    <section className="w-full bg-[#FAFBFD] px-6 py-20 font-sans antialiased lg:px-10">
      <AnimateInView animateOnMount className="mx-auto max-w-7xl space-y-6">
        <h2 className="text-3xl font-black leading-tight tracking-tight text-brand-dark sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="max-w-3xl text-base font-medium leading-relaxed text-slate-600">{intro}</p>}
        <div className="overflow-x-auto rounded-[28px] border border-slate-100 bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-brand-dark text-white">
              <tr>
                {columns.map((column) => (
                  <th key={column} className="px-4 py-3 font-black">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]} className="border-t border-slate-100">
                  {row.map((cell) => (
                    <td key={cell} className="px-4 py-3 align-top text-slate-600">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AnimateInView>
    </section>
  );
};

export default ServiceDetailCompare;
