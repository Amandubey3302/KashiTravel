import React, { useEffect, useState } from 'react';
import { blogEvent } from '../../lib/blogAnalytics';
import { calculateTripBudget, defaultBudget, roomRates } from '../../lib/tripBudget';

const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
const budgetFields = [
  ['travellers', 'Travellers', 1, 100, 1],
  ['days', 'Days in Varanasi', 1, 60, 1],
  ['rooms', 'Rooms per night', 0, 100, 1],
  ['roomRate', 'Hotel per room per night (₹)', 0, 1000000, 0.01],
  ['transport', 'Local transport per group per day (₹)', 0, 1000000, 0.01],
  ['food', 'Food per traveller per day (₹)', 0, 1000000, 0.01],
  ['boat', 'Boat rides for the entire party (₹)', 0, 1000000, 0.01],
  ['extras', 'Other expenses for the entire party (₹)', 0, 1000000, 0.01],
];

export function TripBudget({ slug }) {
  const [inputs, setInputs] = useState(defaultBudget);
  const [category, setCategory] = useState('standard');
  const [result, setResult] = useState(() => calculateTripBudget(defaultBudget));
  return (
    <section className="blog-tool" aria-labelledby="budget-calculator">
      <h2 id="budget-calculator">Varanasi Trip Budget Calculator</h2>
      <p>Edit these sample assumptions to match your quotes. The calculator uses one fewer night than days. Add origin travel to other expenses if you want it in the total.</p>
      <form onSubmit={(event) => {
        event.preventDefault();
        setResult(calculateTripBudget(Object.fromEntries(budgetFields.map(([name]) => [name, Number(inputs[name])]))));
        blogEvent('blog_calculator_use', slug);
      }}>
        <div className="grid gap-3 sm:grid-cols-2">
          <label>Hotel category
            <select value={category} onChange={({ target }) => {
              setCategory(target.value);
              setInputs({ ...inputs, roomRate: roomRates[target.value] });
            }}>
              <option value="budget">Budget</option><option value="standard">Standard</option><option value="premium">Premium</option>
            </select>
          </label>
          {budgetFields.map(([name, label, min, max, step]) => (
            <label key={name}>{label}
              <input name={name} type="number" min={min} max={max} step={step} required value={inputs[name]}
                onChange={({ target }) => setInputs({ ...inputs, [name]: target.value })} />
            </label>
          ))}
        </div>
        <button className="blog-button" type="submit">Calculate estimate</button>
      </form>
      <div aria-live="polite" className="mt-5 border-t border-gold-200 pt-4">
        <strong className="block text-lg">Estimated total {money.format(result.total)}</strong>
        <span>{money.format(result.perPerson)} per traveller</span>
        <p className="text-sm">Stay {money.format(result.accommodation)} · Food {money.format(result.meals)} · Local travel {money.format(result.localTravel)}</p>
      </div>
    </section>
  );
}

export function GhatSearch() {
  const [query, setQuery] = useState('');
  const [count, setCount] = useState(null);
  useEffect(() => {
    const rows = [...document.querySelectorAll('#ghat-index + .blog-table tbody tr')];
    if (!rows.length) return;
    const normalise = (value) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const terms = normalise(query).trim().split(/\s+/);
    const matches = rows.filter((row) => {
      row.hidden = !terms.every((term) => normalise(row.textContent).includes(term));
      return !row.hidden;
    });
    setCount(matches.length);
    return () => { rows.forEach((row) => { row.hidden = false; }); };
  }, [query]);
  return <div className="blog-tool">
    <label>Find a ghat in the reference table
      <input type="search" value={query} onChange={({ target }) => setQuery(target.value)} placeholder="Name, alias or landmark" />
    </label>
    <p aria-live="polite">{count !== null && count + (count === 1 ? ' entry shown' : ' entries shown')}</p>
  </div>;
}

const checklists = {
  temple: ['Confirm the Trust’s latest timing, queue and gate.', 'Save or print any booking and reporting instructions.', 'Leave phones and large bags at your stay or confirm locker arrangements.', 'Agree on a vehicle drop-off and phone-free meeting point.', 'Confirm the walking route for children and older relatives.', 'Allow time before your next timed booking.'],
  family: ['Confirm exact station, pickup and luggage plan.', 'Ask the hotel about lift access and room occupancy.', 'Leave one flexible block for darshan delays.', 'Check the Sarnath museum and monument schedules separately.', 'Plan a land alternative to the boat ride.', 'Save quotes, booking documents and return transfer details.'],
  senior: ['Get the distance and step count from roadside drop-off to reception.', 'Confirm the correct darshan entrance and assisted access for the date.', 'Carry prescribed medicines and an emergency contact record.', 'Reserve seated rest time between outings.', 'Check toilets and meal timing before leaving.', 'Have a transport plan that still works during diversions.'],
};

export function TravelChecklist({ type }) {
  const items = checklists[type];
  if (!items) return null;
  return (
    <section className="blog-tool blog-checklist" aria-labelledby="travel-checklist">
      <h2 id="travel-checklist">{type === 'temple' ? 'Kashi Vishwanath Visiting Checklist' : type === 'senior' ? 'Senior Citizen Pilgrimage Checklist' : 'Varanasi Family Travel Checklist'}</h2>
      <ul className="my-4 space-y-2">
        {items.map((item) => <li key={item}><label className="flex items-start gap-3"><input type="checkbox" />{item}</label></li>)}
      </ul>
      <button type="button" className="blog-button" onClick={() => window.print()}>Print checklist</button>
    </section>
  );
}
