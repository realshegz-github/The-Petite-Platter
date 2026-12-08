import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router';
import {
  ChefHat,
  Percent,
  Receipt,
  Package,
  CakeSlice,
  CupSoda,
  Droplets,
  Utensils,
  type LucideIcon,
} from 'lucide-react';
import { ImageWithFallback } from '~/components/fig/ImageWithFallback';
import heroBg from "../../assets/hero-culinary.jpg";
import canapes1 from "../../assets/canapes1.jpg";
import sandwich1 from "../../assets/sandwich1.jpg";
import poultry1 from "../../assets/poultry1.jpg";
import beef2 from "../../assets/beef2.jpg";
import seafood2 from "../../assets/seafood2.jpg";
import salads1 from "../../assets/salads1.jpg";
import otherImg from "../../assets/other.jpg";
import sweetOption1 from "../../assets/sweet-option1.jpg";
import smallPlates1 from "../../assets/small-plates1.jpg";
import corporateBoxes3 from "../../assets/corporate-boxes3.jpg";

const canapeTiers = [
  { options: 2, price: 6500 },
  { options: 3, price: 9000 },
  { options: 4, price: 12500 },
  { options: 5, price: 15000 },
  { options: 6, price: 19500 },
];

const corporateOptions = [
  'Rasta Pasta, Jerk Chicken and Seasonal Sautéed Vegetables',
  'Prawn Linguine with Cherry Tomatoes',
  'Guava Lime Glazed Beef Ribs with Silky Potato Mash',
  'Oxtail, Rice and Peas and Plantain Cubes',
  'Hibachi Bowl - Special Fried Rice with Sliced Beef Steak and Drizzle of Yum-Yum Sauce',
];

const corporateIncludes: { icon: LucideIcon; label: string }[] = [
  { icon: CakeSlice, label: 'A dessert option' },
  { icon: CupSoda, label: 'A drink or cold-pressed juice' },
  { icon: Droplets, label: 'A bottle of water' },
  { icon: Utensils, label: 'Cutlery' },
];

const corporateTerms: { label: string; value: string; note?: string }[] = [
  { label: 'Minimum order', value: '24 units per choice', note: 'At least 50 MOQ' },
  { label: 'Service charge', value: '15%' },
  { label: 'Transport', value: 'N50,000' },
];

const formatNaira = (amount: number) => `N${amount.toLocaleString('en-NG')}`;

function PricingTerm({
  icon: Icon,
  label,
  value,
  note,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
        style={{ backgroundColor: '#F5EDE3', border: '1px solid #E8CAB0' }}
      >
        <Icon size={18} strokeWidth={1.5} style={{ color: '#9F5A3B' }} />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.15em]" style={{ color: '#9F5A3B' }}>
          {label}
        </p>
        <p className="text-base font-medium" style={{ color: '#2C1810' }}>
          {value}
        </p>
        {note && <p className="text-xs text-gray-500">{note}</p>}
      </div>
    </div>
  );
}

export function MenuPage() {
  // The selected tab lives in the URL (?category=…) so other pages can link
  // straight to a section and a refreshed or shared link keeps the tab.
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('category');

  const categories = [
    { id: 'canapes', name: 'Canapés' },
    { id: 'sandwiches', name: 'Sandwiches & Burgers' },
    { id: 'poultry', name: 'Poultry' },
    { id: 'beef', name: 'Beef' },
    { id: 'seafood', name: 'Seafood' },
    { id: 'salads', name: 'Salads' },
    { id: 'others', name: 'Others' },
    { id: 'sweet', name: 'Sweet Options' },
    { id: 'smallplates', name: 'Small Plates' },
    { id: 'corporate', name: 'Corporate Packs' },
  ];

  const menuData = {
    canapes: {
      title: 'Canapés - Crostinis, Bruschetta & Breads',
      image: canapes1,
      items: [
        'Duck Crostini with Blackberry-Thyme Jam & Brie',
        'Missouri Toast',
        'Prosciutto Brie Crostini',
        'Honey Maple Butter Biscuits',
        'Butter Garlic and Herb Focaccia Bites / Smoked Mediterranean Dip',
        'Maple & Soy Glazed Chicken Panzanella',
      ],
    },
    sandwiches: {
      title: 'Sandwiches and Burgers',
      image: sandwich1,
      items: [
        'Chicken Caesar Mini Croissant',
        'Turkey Bacon Avocado Focaccia Sandwich',
        'Chicken and Sweetcorn',
        'Cranberry Jalapeño Chicken Sandwich',
        'Tuna Delight',
        'Prawn & Mayo',
        'Hot Honey Chicken Slider',
        'Fillet "O" Fish Burger',
      ],
    },
    poultry: {
      title: 'Poultry',
      image: poultry1,
      items: [
        'Chicken Potato Croquette',
        'Bourbon Glazed Sesame Chicken Skewers',
        'Jerk Chicken Wings',
        'Honey Suya Chicken Wings',
        'Pineapple Chicken or Pork Balls',
        'Awo Tartlet',
        'Bang Bang Chicken Skewers',
        'Salt & Pepper Wings',
        'Guinea Fowl Tartlets',
      ],
    },
    beef: {
      title: 'Beef',
      image: beef2,
      items: [
        'Goat Meat Tacos',
        'Beef Stuffed Plantain Croquettes',
        'Korean Corn Dogs',
        'Ox Tail Empanadas',
        'Meatloaf Cupcake Topped (Bacon Jam and Potato Mash)',
        'Jerk Ribs',
        'Dundun Philly Pockets (Smokey)',
        'Plantain Pies',
        'Shredded Beef Suya Potato Waffle Disks',
        'Mini Cottage Pies',
        'Korean Meatballs',
        'Italian Meatballs',
      ],
    },
    seafood: {
      title: 'Seafood',
      image: seafood2,
      items: [
        'Crispy Prawn Balls',
        'Grilled Miso Salmon on a Bed of Arugula',
        'Asian Burger Slider',
        'Shrimp Rolls',
        'Shrimp Toast',
        'Crispy Pork Shrimp Wontons',
        'Crispy Sweet and Sour Fish',
        'Fish (Seabass) Cigarettes',
      ],
    },
    salads: {
      title: 'Salads',
      image: salads1,
      items: [
        'Miso Salmon on a Bed of Arugula Peach Salad',
        'Mini Chicken Caesar Salad Cups',
        'TPP Fully Loaded Pasta Salad',
      ],
    },
    others: {
      title: 'Others',
      image: otherImg,
      items: [
        'Sweet Potato Sesame Balls',
        'Spicy Tomato and Thyme Arancini / Stuffed with Spicy Guinea Fowl',
        'Mini Crisp Plantain Waffles and Chicken Gizzards / Gizdo Cups',
        'Korean Corn Dogs',
        'Patatas Bravas or Potato Pavé',
        'Ewa Agoyin Hummus Flatbread',
      ],
    },
    sweet: {
      title: 'Sweet Options',
      image: sweetOption1,
      items: [
        'Flat Crisp Waffle Disks - Filled with Dulce de Leche',
        'Mini Tarts – Chocolate & Caramel, Berry',
        'Woven Cinnamon Rolls',
        'Caramel Covered Popcorn',
        'Chocolate Duo Mousse Cups',
        'Orange and Passion Fruit Jam Tea Cakes',
      ],
    },
    smallplates: {
      title: 'Small Plates and After-Party Bites',
      image: smallPlates1,
      items: [
        'Rasta Pasta & Jerk Chicken',
        'Loaded Fries with Chicken and Beef Suya',
        'Prawn Linguine with Cherry Tomatoes',
        'Chicken and Mushroom Pasta',
        'Guava/Lime Glazed Beef Ribs & Silky Potato Mash with Jamaican Slaw',
        'Mini Belgian Waffles with Crispy Chicken Wings',
        'Oxtail with Rice and Peas, Plantain Waffle Disk',
        'Asun Jollof',
        'Lamb Chops and Grilled Creamy Potatoes',
        'Chicken Stir-fry Noodles',
        'Hibachi Bowl - Special Fried Rice with Sliced Beef Steak and a Drizzle of Yum-Yum Sauce',
        'Ewa Agoyin Waffle',
      ],
    },
    corporate: {
      title: 'Corporate Food Branded Pack Options',
      image: corporateBoxes3,
      items: [
        'Rasta Pasta, Jerk Chicken and Seasonal Sautéed Vegetables',
        'Prawn Linguine with Cherry Tomatoes',
        'Guava Lime Glazed Beef Ribs with Silky Potato Mash',
        'Oxtail, Rice and Peas and Plantain Cubes',
        'Hibachi Bowl - Special Fried Rice with Sliced Beef Steak and a Drizzle of Yum-Yum Sauce',
      ],
    },
  };

  type CategoryId = keyof typeof menuData;
  const isCategory = (id: string | null): id is CategoryId => !!id && id in menuData;
  const activeCategory: CategoryId = isCategory(requested) ? requested : 'canapes';
  const currentCategory = menuData[activeCategory];

  const setActiveCategory = (id: string) => {
    setSearchParams({ category: id }, { replace: true, preventScrollReset: true });
  };

  // Arriving with ?category=… (e.g. from the home page): bring the menu into view.
  useEffect(() => {
    if (!isCategory(requested)) return;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById('menu-categories');
      if (!target) return;
      const headerHeight = document.querySelector('header')?.offsetHeight ?? 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
    return () => cancelAnimationFrame(frame);
    // Only on first arrival, not on every tab click.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-cover bg-center"
  style={{ backgroundImage: `url(${heroBg})` }}>
   {/* Overlay gradient */}
  <div className="absolute inset-0 bg-black/70"></div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ChefHat className="w-16 h-16 mx-auto mb-6" style={{ color: '#fff' }} />
          <h1
            className="text-4xl lg:text-6xl mb-6"
            style={{ fontFamily: 'var(--font-headline)', color: '#fff' }}
          >
            The Petite Platter Menu
          </h1>
          <div className="w-24 h-1 rounded-full mx-auto mb-6" style={{ backgroundColor: '#fff' }}></div>
          <p className="text-lg lg:text-xl max-w-3xl mx-auto text-[#fff] leading-relaxed">
            Elevated small bites crafted with intention, balance, and precision
          </p>
        </div>
      </section>

      {/* Menu Categories Navigation */}
      <section
        id="menu-categories"
        className="sticky top-20 lg:top-24 z-40 bg-white border-b border-gray-200 shadow-sm"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto scrollbar-hide py-4 gap-2 lg:gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex-shrink-0 px-4 lg:px-6 py-2 lg:py-3 rounded-full text-sm lg:text-base transition-all duration-200 whitespace-nowrap ${
                  activeCategory === category.id
                    ? 'text-white shadow-lg'
                    : 'text-gray-700 bg-gray-100 hover:bg-gray-200'
                }`}
                style={
                  activeCategory === category.id
                    ? { backgroundColor: '#9F5A3B' }
                    : {}
                }
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <div className="sticky top-40 rounded-lg overflow-hidden shadow-2xl h-[400px] lg:h-[600px]">
                <ImageWithFallback
                  src={currentCategory.image}
                  alt={currentCategory.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Menu Items */}
            <div className="order-1 lg:order-2">
              <h2
                className="text-3xl lg:text-4xl mb-8"
                style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
              >
                {currentCategory.title}
              </h2>
              <div className="space-y-4">
                {currentCategory.items.map((item, index) => (
                  <div
                    key={index}
                    className="p-4 lg:p-6 rounded-lg border transition-all duration-300 hover:shadow-md"
                    style={{ borderColor: '#E8CAB0', backgroundColor: '#FDFCFA' }}
                  >
                    <p className="text-base lg:text-lg text-gray-800">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Packages */}
      <section className="relative py-20 lg:py-28 overflow-hidden" style={{ backgroundColor: '#E7E1D5' }}>
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-0 w-[640px] h-[640px] rounded-full opacity-70 blur-3xl"
          style={{ background: 'radial-gradient(circle, #F5EDE3 0%, transparent 70%)' }}
        />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {/* Header */}
            <div className="text-center mb-12 lg:mb-16">
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="h-px w-10" style={{ backgroundColor: '#B87956' }} />
                <span className="text-xs lg:text-sm uppercase tracking-[0.3em]" style={{ color: '#9F5A3B' }}>
                  Packages
                </span>
                <span className="h-px w-10" style={{ backgroundColor: '#B87956' }} />
              </div>
              <h2
                className="text-3xl lg:text-5xl mb-4"
                style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
              >
                Pricing & Packages
              </h2>
              <p className="text-base lg:text-lg text-gray-700 max-w-2xl mx-auto">
                Canapés priced per head, plus small plates and branded corporate packs
              </p>
            </div>

            {/* Canapé price per head */}
            <div className="bg-white rounded-2xl shadow-lg border p-6 sm:p-8 lg:p-10 mb-8" style={{ borderColor: '#E8CAB0' }}>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-8">
                <div>
                  <h3 className="text-2xl lg:text-3xl" style={{ color: '#7F371F', fontFamily: 'var(--font-headline)' }}>
                    Canapé Price Per Head
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">Choose how many canapé options you'd like served</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4">
                {canapeTiers.map((tier) => (
                  <div
                    key={tier.options}
                    className="group relative rounded-xl border p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#9F5A3B]"
                    style={{ borderColor: '#E8CAB0', backgroundColor: '#FDFCFA' }}
                  >
                    <p
                      className="text-4xl lg:text-5xl leading-none mb-1 transition-colors duration-300"
                      style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
                    >
                      {tier.options}
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.2em] mb-4" style={{ color: '#9F5A3B' }}>
                      Options
                    </p>
                    <span className="block h-px w-8 mx-auto mb-4" style={{ backgroundColor: '#E8CAB0' }} />
                    <p className="text-xl lg:text-2xl font-semibold" style={{ color: '#2C1810' }}>
                      {formatNaira(tier.price)}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">per head</p>
                    <p className="text-[11px] mt-3 text-gray-500">
                      ≈ {formatNaira(Math.round(tier.price / tier.options))} per option
                    </p>
                  </div>
                ))}
              </div>

              <div
                className="mt-8 pt-6 border-t grid grid-cols-1 sm:grid-cols-2 gap-4"
                style={{ borderColor: '#F0E4D7' }}
              >
                <PricingTerm icon={Percent} label="Service charge" value="15%" />
                <PricingTerm
                  icon={Receipt}
                  label="Minimum order"
                  value="N500,000"
                  note="Excluding service charge and VAT"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Small plates (prices hidden per client request) */}
              <div
                className="bg-white rounded-2xl shadow-lg border p-6 sm:p-8 lg:p-10 flex flex-col"
                style={{ borderColor: '#E8CAB0' }}
              >
                <h3 className="text-2xl lg:text-3xl mb-1" style={{ color: '#7F371F', fontFamily: 'var(--font-headline)' }}>
                  Small Plates & After-Party Bites
                </h3>
                <p className="text-sm text-gray-600 mb-6">Hearty, composed plates for late-night and after-party service</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 flex-1">
                  {menuData.smallplates.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 py-2.5 border-b text-sm text-gray-800"
                      style={{ borderColor: '#F0E4D7' }}
                    >
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: '#B87956' }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact#enquiry-form"
                  className="group inline-flex items-center gap-2 mt-6 text-sm font-medium self-start"
                  style={{ color: '#9F5A3B' }}
                >
                  <span className="border-b pb-0.5" style={{ borderColor: '#B87956' }}>
                    Enquire for pricing
                  </span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden>
                    →
                  </span>
                </Link>
              </div>

              {/* Corporate packs */}
              <div className="rounded-2xl shadow-lg overflow-hidden flex flex-col" style={{ backgroundColor: '#2C1810' }}>
                <div className="relative h-40 lg:h-44">
                  <img src={corporateBoxes3} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top, #2C1810 0%, rgba(44,24,16,0.4) 60%, rgba(44,24,16,0.2) 100%)' }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 px-6 sm:px-8 lg:px-10 pb-4">
                    <span
                      className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full backdrop-blur-sm mb-2"
                      style={{ backgroundColor: 'rgba(245,237,227,0.12)', color: '#E8CAB0', border: '1px solid rgba(232,202,176,0.3)' }}
                    >
                      <Package size={12} /> Corporate
                    </span>
                    <h3 className="text-2xl lg:text-3xl" style={{ color: '#F5EDE3', fontFamily: 'var(--font-headline)' }}>
                      Branded Corporate Packs
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8 lg:p-10 pt-6 flex flex-col flex-1">
                  <p className="text-xs uppercase tracking-[0.2em] mb-3" style={{ color: '#B87956' }}>
                    Available options
                  </p>
                  <ol className="space-y-2.5 mb-8">
                    {corporateOptions.map((item, index) => (
                      <li key={item} className="flex items-start gap-3 text-sm" style={{ color: 'rgba(245,237,227,0.9)' }}>
                        <span
                          className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[11px]"
                          style={{ border: '1px solid rgba(232,202,176,0.4)', color: '#E8CAB0' }}
                        >
                          {index + 1}
                        </span>
                        <span className="pt-0.5">{item}</span>
                      </li>
                    ))}
                  </ol>

                  <p className="text-xs uppercase tracking-[0.2em] mb-3" style={{ color: '#B87956' }}>
                    Every pack includes
                  </p>
                  <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                    {corporateIncludes.map(({ icon: Icon, label }) => (
                      <li
                        key={label}
                        className="flex flex-col items-center text-center gap-2 rounded-xl p-3"
                        style={{ backgroundColor: 'rgba(245,237,227,0.06)', border: '1px solid rgba(232,202,176,0.15)' }}
                      >
                        <Icon size={20} strokeWidth={1.5} style={{ color: '#E8CAB0' }} />
                        <span className="text-xs leading-snug" style={{ color: 'rgba(245,237,227,0.85)' }}>
                          {label}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className="mt-auto pt-6 border-t grid grid-cols-1 sm:grid-cols-3 gap-4"
                    style={{ borderColor: 'rgba(232,202,176,0.15)' }}
                  >
                    {corporateTerms.map((term) => (
                      <div key={term.label}>
                        <p className="text-[11px] uppercase tracking-[0.15em] mb-1" style={{ color: '#B87956' }}>
                          {term.label}
                        </p>
                        <p className="text-sm font-medium" style={{ color: '#F5EDE3' }}>
                          {term.value}
                        </p>
                        {term.note && (
                          <p className="text-xs mt-0.5" style={{ color: 'rgba(245,237,227,0.6)' }}>
                            {term.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-[#9F5A3B] to-[#7F371F] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-3xl lg:text-5xl mb-6"
            style={{ fontFamily: 'var(--font-headline)' }}
          >
            Ready to Order?
          </h2>
          <p className="text-lg lg:text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Contact us to discuss your event and create a customized menu
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-white rounded-md text-base lg:text-lg transition-all duration-200 hover:shadow-xl hover:scale-105"
            style={{ color: '#9F5A3B' }}
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}