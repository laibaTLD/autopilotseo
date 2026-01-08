import React from 'react';
import PageShell from '../../pages/common/PageShell';

type Item = { id: string; title: string; slug: string };

type Props = {
  title: string;
  items: Item[];
  onNavigate: (view: string) => void;
};

const CategoryList: React.FC<Props> = ({ title, items, onNavigate }) => (
  <PageShell title={title} subtitle="Explore curated resources and comparisons.">
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <div key={i} className="p-6 bg-white rounded-xl border border-slate-200 hover:border-purple-300 transition">
              <div className="font-bold text-slate-900 mb-2">{item.title}</div>
              <button onClick={() => onNavigate(item.slug)} className="text-purple-600 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-600">Read →</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  </PageShell>
);

export default CategoryList;

