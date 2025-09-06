
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center my-10 text-center">
      <div className="relative w-16 h-16">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-slate-200 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-t-4 border-indigo-600 rounded-full animate-spin"></div>
      </div>
      <p className="mt-4 text-slate-600 font-medium">L'intelligenza artificiale sta analizzando la circolare...</p>
      <p className="text-sm text-slate-500">Potrebbe richiedere qualche secondo.</p>
    </div>
  );
};

export default Loader;
