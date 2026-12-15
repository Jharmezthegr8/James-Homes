import { useCallback, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Hero, { PRICE_RANGES } from './components/Hero.jsx';
import Listings from './components/Listings.jsx';
import PropertyDrawer from './components/PropertyDrawer.jsx';
import SavedDrawer from './components/SavedDrawer.jsx';
import Neighborhoods from './components/Neighborhoods.jsx';
import Footer from './components/Footer.jsx';
import { properties } from './data/properties.js';

const DEFAULTS = {
  location: 'Any location',
  typeLabel: 'Any type',
  priceLabel: 'Any price',
  category: 'All',
  beds: 0,
  sort: 'Featured',
  savedOnly: false,
};

export default function App() {
  const [filters, setFilters] = useState(DEFAULTS);
  const [saved, setSaved] = useState([]);
  const [active, setActive] = useState(null);
  const [savedOpen, setSavedOpen] = useState(false);

  const toggleSave = useCallback(
    (id) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])),
    []
  );
  const closeDrawer = useCallback(() => setActive(null), []);
  const closeSaved = useCallback(() => setSavedOpen(false), []);

  const results = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.label === filters.priceLabel) || PRICE_RANGES[0];
    let list = properties.filter((p) => {
      if (filters.category !== 'All' && p.category !== filters.category) return false;
      if (filters.location !== 'Any location' && p.city !== filters.location) return false;
      if (p.price < range.min || p.price >= range.max) return false;
      if (filters.beds && p.beds < filters.beds) return false;
      if (filters.savedOnly && !saved.includes(p.id)) return false;
      return true;
    });
    if (filters.sort === 'Price: Low to High') list = [...list].sort((a, b) => a.price - b.price);
    else if (filters.sort === 'Price: High to Low') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [filters, saved]);

  const featured = properties.find((p) => p.featured) || properties[0];
  const savedItems = properties.filter((p) => saved.includes(p.id));

  const scrollToListings = () =>
    document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });

  const schedule = () => setActive(featured);

  return (
    <>
      <Header savedCount={saved.length} onOpenSaved={() => setSavedOpen(true)} onSchedule={schedule} />
      <main>
        <Hero
          filters={filters}
          setFilters={setFilters}
          onSearch={scrollToListings}
          featured={featured}
          onOpen={setActive}
        />
        <Listings
          results={results}
          filters={filters}
          setFilters={setFilters}
          saved={saved}
          onToggleSave={toggleSave}
          onOpen={setActive}
          onReset={() => setFilters(DEFAULTS)}
        />
        <Neighborhoods />
      </main>
      <Footer />
      <PropertyDrawer
        property={active}
        saved={active ? saved.includes(active.id) : false}
        onToggleSave={toggleSave}
        onClose={closeDrawer}
      />
      <SavedDrawer
        open={savedOpen}
        items={savedItems}
        onClose={closeSaved}
        onRemove={toggleSave}
        onOpenProperty={(p) => {
          setSavedOpen(false);
          setActive(p);
        }}
      />
    </>
  );
}
