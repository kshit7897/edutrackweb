
import React from 'react';

interface DataTableProps<T,> {
  headers: string[];
  data: T[];
  renderRow: (item: T, index: number) => React.ReactNode;
}

const DataTable = <T,>({ headers, data, renderRow }: DataTableProps<T>) => {
  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-slate-400">
          <thead className="text-xs text-slate-300 uppercase bg-slate-700/50">
            <tr>
              {headers.map((header) => (
                <th key={header} scope="col" className="px-6 py-3 font-medium tracking-wider">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <React.Fragment key={index}>
                {renderRow(item, index)}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
       {data.length === 0 && (
        <div className="text-center py-10 text-slate-500">
            No data available.
        </div>
        )}
    </div>
  );
};

export default DataTable;
