import {
  ArrowLeft, ArrowRight, ChevronDown, Plus, RotateCcw,
  Sparkles, Trash2, Utensils,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { InfoTip, SectionTitle } from './components';
import { SAMPLE_PLAN } from './data';
import { suggestions } from './scoring';
import type { FoodEntry, MealPlan, MealType } from './types';

const META: Record<MealType, { label: string; hint: string; initial: string }> = {
  breakfast: { label: 'Breakfast', hint: 'Your first meal of the day', initial: 'B' },
  lunch: { label: 'Lunch', hint: 'Your midday meal', initial: 'L' },
  dinner: { label: 'Dinner', hint: 'Your evening meal', initial: 'D' },
  snacks: { label: 'Snacks', hint: 'Anything between meals', initial: 'S' },
};
const mealTypes = Object.keys(META) as MealType[];
const makeId = () => crypto.randomUUID();

interface CalculatorProps {
  plan: MealPlan;
  setPlan: (plan: MealPlan) => void;
  onBack: () => void;
  onCalculate: () => void;
  onToast: (message: string) => void;
}

export default function Calculator({ plan, setPlan, onBack, onCalculate, onToast }: CalculatorProps) {
  const [active, setActive] = useState<MealType>('breakfast');
  const [error, setError] = useState('');
  const total = Object.values(plan).flat().length;
  const complete = Object.values(plan).filter((meal) => meal.length).length;

  useEffect(() => setError(''), [plan]);
  const add = (meal: MealType) => setPlan({ ...plan, [meal]: [...plan[meal], { id: makeId(), name: '', quantity: 1 }] });
  const update = (meal: MealType, entry: FoodEntry) => setPlan({ ...plan, [meal]: plan[meal].map((item) => item.id === entry.id ? entry : item) });
  const remove = (meal: MealType, entryId: string) => setPlan({ ...plan, [meal]: plan[meal].filter((item) => item.id !== entryId) });

  function calculate() {
    if (!total) return setError('Add at least one food item to calculate your score.');
    if (Object.values(plan).flat().some((entry) => !entry.name.trim() || entry.quantity <= 0)) {
      return setError('Complete or remove the unfinished food items first.');
    }
    onCalculate();
  }

  function loadSample() {
    setPlan(structuredClone(SAMPLE_PLAN));
    onToast('A balanced sample day was added.');
  }

  return <main className="min-h-[calc(100vh-4rem)] bg-canvas pb-16">
    <div className="border-b bg-white">
      <div className="container-page py-8">
        <button onClick={onBack} className="mb-5 flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-primary"><ArrowLeft size={17}/> Back to home</button>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle eyebrow="Daily assessment" title="What did you eat today?" copy="Add each food and the number of usual servings. Estimates are enough; this is about patterns, not perfect tracking."/>
          <div className="min-w-56">
            <div className="mb-2 flex justify-between text-xs font-bold text-slate-500"><span>MEALS ADDED</span><span>{complete} of 4</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${complete * 25}%` }}/></div>
          </div>
        </div>
      </div>
    </div>

    <div className="container-page mt-8 grid gap-8 lg:grid-cols-[1fr_300px]">
      <section>
        <div className="mb-5 grid grid-cols-2 gap-2 rounded-2xl bg-white p-2 shadow-sm sm:grid-cols-4">
          {mealTypes.map((meal) => <button key={meal} onClick={() => setActive(meal)} className={`rounded-xl px-3 py-3 text-left transition ${active === meal ? 'bg-blue-50 text-primary' : 'text-slate-500 hover:bg-slate-50'}`}>
            <span className="flex items-center justify-between"><span className="text-sm font-extrabold">{META[meal].label}</span>{plan[meal].length > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[10px] text-white">{plan[meal].length}</span>}</span>
          </button>)}
        </div>
        <MealCard type={active} entries={plan[active]} onAdd={() => add(active)} onUpdate={(entry) => update(active, entry)} onRemove={(entryId) => remove(active, entryId)}/>
        {error && <div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</div>}
        <div className="mt-6 flex flex-col-reverse justify-between gap-3 sm:flex-row">
          <button onClick={loadSample} className="btn-secondary"><Sparkles size={17}/> Try a sample day</button>
          <button onClick={calculate} className="btn-primary">Calculate nutrition score <ArrowRight size={18}/></button>
        </div>
      </section>

      <aside className="space-y-5">
        <div className="card p-5">
          <h3 className="flex items-center gap-2 font-extrabold text-navy"><Utensils size={18} className="text-primary"/> Your day so far</h3>
          <div className="mt-4 space-y-3">{mealTypes.map((meal) => <button key={meal} onClick={() => setActive(meal)} className="flex w-full items-center justify-between text-sm"><span className="font-semibold text-slate-600">{META[meal].label}</span><span className={plan[meal].length ? 'font-bold text-primary' : 'text-slate-400'}>{plan[meal].length ? `${plan[meal].length} item${plan[meal].length > 1 ? 's' : ''}` : 'Not added'}</span></button>)}</div>
          <div className="mt-5 border-t pt-4 text-sm"><span className="flex justify-between font-bold"><span>Total foods</span><span className="text-primary">{total}</span></span></div>
        </div>
        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <h3 className="flex items-center gap-2 font-bold text-navy">A quick note <InfoTip text="The calculator uses reference servings and is intended for general wellness education."/></h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">Choose the closest food if yours is not listed, or type a custom name. Recognized foods receive a more detailed analysis.</p>
        </div>
        {total > 0 && <button onClick={() => { setPlan({ breakfast: [], lunch: [], dinner: [], snacks: [] }); onToast('Your meal entries were cleared.'); }} className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-red-600"><RotateCcw size={15}/> Clear all meals</button>}
      </aside>
    </div>
  </main>;
}

interface MealCardProps {
  type: MealType; entries: FoodEntry[]; onAdd: () => void;
  onUpdate: (entry: FoodEntry) => void; onRemove: (id: string) => void;
}

function MealCard({ type, entries, onAdd, onUpdate, onRemove }: MealCardProps) {
  const meta = META[type];
  return <div className="card overflow-visible">
    <div className="flex items-center gap-4 border-b p-5 sm:p-6">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 font-black text-primary" aria-hidden>{meta.initial}</span>
      <div><h2 className="text-xl font-extrabold text-navy">{meta.label}</h2><p className="text-sm text-slate-500">{meta.hint}</p></div>
    </div>
    <div className="p-5 sm:p-6">
      {entries.length === 0 ? <button onClick={onAdd} className="group grid w-full place-items-center rounded-xl border-2 border-dashed border-slate-200 py-10 text-center transition hover:border-blue-300 hover:bg-blue-50/50">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-50 text-primary transition group-hover:scale-110"><Plus size={20}/></span>
        <strong className="mt-3 text-sm text-navy">Add your first {meta.label.toLowerCase()} item</strong><span className="mt-1 text-xs text-slate-500">Search common foods or type your own</span>
      </button> : <div className="space-y-4">{entries.map((entry, index) => <FoodRow key={entry.id} entry={entry} index={index} onUpdate={onUpdate} onRemove={() => onRemove(entry.id)}/>)}</div>}
      {entries.length > 0 && <button onClick={onAdd} className="mt-5 flex items-center gap-2 text-sm font-extrabold text-primary hover:text-blue-700"><Plus size={17}/> Add another item</button>}
    </div>
  </div>;
}

function FoodRow({ entry, index, onUpdate, onRemove }: { entry: FoodEntry; index: number; onUpdate: (entry: FoodEntry) => void; onRemove: () => void }) {
  const [open, setOpen] = useState(false);
  const items = useMemo(() => suggestions(entry.name), [entry.name]);
  return <div className="grid gap-3 rounded-xl bg-canvas p-4 sm:grid-cols-[1fr_150px_36px] sm:items-end">
    <div className="relative">
      <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-slate-500" htmlFor={`food-${entry.id}`}>Food item {index + 1}</label>
      <div className="relative"><input id={`food-${entry.id}`} autoComplete="off" value={entry.name} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)} onChange={(event) => { onUpdate({ ...entry, name: event.target.value }); setOpen(true); }} placeholder="e.g. Lentils / dal" className="w-full rounded-xl border bg-white px-4 py-3 pr-10 text-sm font-semibold placeholder:font-normal placeholder:text-slate-400"/><ChevronDown size={17} className="pointer-events-none absolute right-3 top-3.5 text-slate-400"/></div>
      {open && items.length > 0 && <div className="absolute z-30 mt-1 max-h-60 w-full overflow-auto rounded-xl border bg-white p-1 shadow-xl">{items.map((food) => <button key={food.name} type="button" onMouseDown={() => { onUpdate({ ...entry, name: food.name }); setOpen(false); }} className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left hover:bg-blue-50"><span><strong className="block text-sm text-slate-800">{food.name}</strong><span className="text-xs text-slate-400">{food.serving}</span></span><span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-bold uppercase text-slate-500">{food.category.replace(/([A-Z])/g, ' $1')}</span></button>)}</div>}
    </div>
    <div><label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-slate-500" htmlFor={`qty-${entry.id}`}>Servings</label><input id={`qty-${entry.id}`} type="number" min="0.25" max="20" step="0.25" value={entry.quantity} onChange={(event) => onUpdate({ ...entry, quantity: Number(event.target.value) })} className="w-full rounded-xl border bg-white px-4 py-3 text-sm font-semibold"/></div>
    <button onClick={onRemove} aria-label="Remove food item" className="grid h-10 w-10 place-items-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600"><Trash2 size={17}/></button>
  </div>;
}
