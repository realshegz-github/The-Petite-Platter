import { useState } from 'react';
import { Link } from 'react-router';
import { ChefHat } from 'lucide-react';
import { ImageWithFallback } from '~/components/fig/ImageWithFallback';
import heroBg from "../../assets/hero-culinary.jpg";

export function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('canapes');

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
      image: 'https://images.unsplash.com/photo-1760594308930-06b631dd916b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwc21hbGwlMjBwbGF0ZXMlMjBlbGVnYW50JTIwZm9vZHxlbnwxfHx8fDE3NzI4MDI4ODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      items: [
        'Grilled Chicken Panzanella',
        'Duck Crostini with Blackberry-Thyme Jam & Brie',
        'Missouri Toast',
        'Prosciutto Brie Crostini',
        'Honey Maple Butter Biscuits',
        'Butter Garlic and Herb Focaccia Bites / Smoked Mediterranean Dip',
        'Garlic Bread',
        'Maple & Soy Glazed Chicken Panzanella',
      ],
    },
    sandwiches: {
      title: 'Sandwiches and Burgers',
      image: 'https://images.unsplash.com/photo-1769812343875-c40f9ec7f846?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2F0ZXJpbmclMjBmb29kJTIwZWxlZ2FudCUyMGV2ZW50fGVufDF8fHx8MTc3MjgwMjg4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      items: [
        'Chicken Caesar Mini Croissant',
        'Turkey Bacon Avocado Focaccia Sandwich',
        'Chicken and Sweetcorn',
        'Cranberry Jalapeño Chicken Sandwich',
        'Tuna Delight',
      ],
    },
    poultry: {
      title: 'Poultry',
      image: 'https://images.unsplash.com/photo-1762631883174-6ea8c0cdc5ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwd2luZ3MlMjBjcmlzcHklMjBmb29kJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzcyODAyODg2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      items: [
        'Chicken Potato Croquette',
        'Bourbon Glazed Sesame Chicken Skewers',
        'Rum and Ginger Beer Glazed Crispy Chicken Wings',
        'Jerk Chicken Wings',
        'Honey Suya Chicken Wings',
        'Bourbon Glazed Chicken Wings',
        'Pineapple Chicken or Pork Balls',
        'Awo Tartlet',
        'Bang Bang Chicken Skewers',
      ],
    },
    beef: {
      title: 'Beef',
      image: 'https://images.unsplash.com/photo-1719329466280-30d8a22e7cb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWVmJTIwcmlicyUyMGdyaWxsZWQlMjBmb29kJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzcyODAyODg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      items: [
        'Goat Meat Tacos',
        'Beef Stuffed Plantain Croquettes',
        'Korean Corn Dogs',
        'Ox Tail Empanadas',
        'Meatloaf Cupcake Topped (Bacon Jam and Potato Mash)',
        'Tamarind Pork Ribs',
        'Dundun Philly Pockets (Smokey)',
        'Plantain Pies',
        'GizTaco (Smokey)',
        'Shredded Beef Suya Potato Waffle Disks',
        'Mini Cottage Pies',
      ],
    },
    seafood: {
      title: 'Seafood',
      image: 'https://images.unsplash.com/photo-1712318457454-2085a9150cd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGxpbmd1aW5lJTIwZm9vZCUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc3MjgwMjg4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      items: [
        'Crispy Prawn Balls',
        'Grilled Miso Salmon on a Bed of Arugula Peach Salad',
        'Mini Tuna Bites',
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
      image: 'https://images.unsplash.com/photo-1760594308930-06b631dd916b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwc21hbGwlMjBwbGF0ZXMlMjBlbGVnYW50JTIwZm9vZHxlbnwxfHx8fDE3NzI4MDI4ODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      items: [
        'Miso Salmon on a Bed of Arugula Peach Salad',
        'Mini Chicken Caesar Salad Cups',
        'TPP Fully Loaded Pasta Salad',
      ],
    },
    others: {
      title: 'Others',
      image: 'https://images.unsplash.com/photo-1769812343875-c40f9ec7f846?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2F0ZXJpbmclMjBmb29kJTIwZWxlZ2FudCUyMGV2ZW50fGVufDF8fHx8MTc3MjgwMjg4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      items: [
        'Sweet Potato Sesame Balls',
        'Spicy Tomato and Thyme Arancini / Stuffed with Spicy Guinea Fowl',
        'Mini Crisp Plantain Waffles and Chicken Gizzards / Gizdo Cups',
        'Korean Corn Dogs',
        'Patatas Bravas or Potato Pavé',
        'Potato Ring',
      ],
    },
    sweet: {
      title: 'Sweet Options',
      image: 'https://images.unsplash.com/photo-1588007327841-9ccff3ef0288?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwdGFydCUyMHBhc3RyeSUyMGVsZWdhbnR8ZW58MXx8fHwxNzcyODAyODg4fDA&ixlib=rb-4.1.0&q=80&w=1080',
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
      image: 'https://images.unsplash.com/photo-1712318457454-2085a9150cd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGxpbmd1aW5lJTIwZm9vZCUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc3MjgwMjg4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      items: [
        { name: 'Rasta Pasta & Jerk Chicken', price: 'N6,000' },
        { name: 'Loaded Fries with Chicken and Beef Suya', price: 'N6,500' },
        { name: 'Prawn Linguine with Cherry Tomatoes', price: 'N6,500' },
        { name: 'Chicken and Mushroom Pasta', price: 'N6,500' },
        { name: 'Guava/Lime Glazed Beef Ribs & Silky Potato Mash with Jamaican Slaw', price: 'N7,500' },
        { name: 'Mini Belgian Waffles with Crispy Chicken Wings', price: 'N5,500' },
        { name: 'Oxtail with Rice and Peas, Plantain Waffle Disk', price: 'N7,500' },
        { name: 'Asun Jollof', price: 'TBA' },
        { name: 'Lamb Chops and Grilled Creamy Potatoes', price: 'N8,500' },
        { name: 'Chicken Stir-fry Noodles', price: 'N5,500' },
        { name: 'Hibachi Bowl - Special Fried Rice with Sliced Beef Steak and a Drizzle of Yum-Yum Sauce', price: 'N6,500' },
        { name: 'Ewa Agoyin Waffle', price: 'N5,000' },
        { name: 'White Rice and Fried Palm Oil Stew with Protein Cutlets', price: 'N6,500' },
      ],
    },
    corporate: {
      title: 'Corporate Food Branded Pack Options',
      image: 'https://images.unsplash.com/photo-1769812343875-c40f9ec7f846?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY2F0ZXJpbmclMjBmb29kJTIwZWxlZ2FudCUyMGV2ZW50fGVufDF8fHx8MTc3MjgwMjg4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      items: [
        'Rasta Pasta, Jerk Chicken and Seasonal Sautéed Vegetables',
        'Prawn Linguine with Cherry Tomatoes',
        'Guava Lime Glazed Beef Ribs with Silky Potato Mash',
        'Oxtail, Rice and Peas and Plantain Cubes',
        'Hibachi Bowl - Special Fried Rice with Sliced Beef Steak and a Drizzle of Yum-Yum Sauce',
      ],
    },
  };

  const currentCategory = menuData[activeCategory as keyof typeof menuData];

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
      <section className="sticky top-20 lg:top-24 z-40 bg-white border-b border-gray-200 shadow-sm">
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
                    {typeof item === 'string' ? (
                      <p className="text-base lg:text-lg text-gray-800">{item}</p>
                    ) : (
                      <div className="flex justify-between items-start gap-4">
                        <p className="text-base lg:text-lg text-gray-800 flex-1">{item.name}</p>
                        <span 
                          className="text-base lg:text-lg font-medium flex-shrink-0"
                          style={{ color: '#9F5A3B' }}
                        >
                          {item.price}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 lg:py-24" style={{ backgroundColor: '#E7E1D5' }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 
              className="text-3xl lg:text-4xl mb-12 text-center"
              style={{ fontFamily: 'var(--font-headline)', color: '#7F371F' }}
            >
              Pricing & Packages
            </h2>
            
            {/* Canapé Pricing */}
            <div className="bg-white rounded-lg shadow-lg p-6 lg:p-10 mb-8">
              <h3 className="text-2xl lg:text-3xl mb-6 text-center" style={{ color: '#7F371F', fontFamily: 'var(--font-headline)' }}>
                Canapé Price Per Head
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-8">
                {[
                  { options: '2 Options', price: 'N6,500' },
                  { options: '3 Options', price: 'N9,000' },
                  { options: '4 Options', price: 'N12,500' },
                  { options: '5 Options', price: 'N15,000' },
                  { options: '6 Options', price: 'N19,500' },
                ].map((pricing, index) => (
                  <div
                    key={index}
                    className="p-4 lg:p-6 rounded-lg border-2 text-center hover:shadow-md transition-all duration-300"
                    style={{ borderColor: '#E8CAB0' }}
                  >
                    <p className="text-lg lg:text-xl font-medium mb-2" style={{ color: '#7F371F' }}>
                      {pricing.options}
                    </p>
                    <p className="text-2xl lg:text-3xl" style={{ color: '#9F5A3B', fontFamily: 'var(--font-headline)' }}>
                      {pricing.price}
                    </p>
                  </div>
                ))}
              </div>
              <div className="border-t pt-6 space-y-3" style={{ borderColor: '#E8CAB0' }}>
                <p className="text-sm lg:text-base text-gray-700">
                  <span className="font-medium" style={{ color: '#7F371F' }}>Service Charge:</span> 15%
                </p>
                <p className="text-sm lg:text-base text-gray-700">
                  <span className="font-medium" style={{ color: '#7F371F' }}>Minimum Order:</span> N500,000 (excluding service charge and VAT)
                </p>
              </div>
            </div>

            {/* Small Plates Pricing */}
            <div className="bg-white rounded-lg shadow-lg p-6 lg:p-10 mb-8">
              <h3 className="text-2xl lg:text-3xl mb-6 text-center" style={{ color: '#7F371F', fontFamily: 'var(--font-headline)' }}>
                Small Plates & After-Party Bites
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {[
                  { name: 'Rasta Pasta & Jerk Chicken', price: 'N6,000' },
                  { name: 'Loaded Fries with Chicken and Beef Suya', price: 'N6,500' },
                  { name: 'Prawn Linguine with Cherry Tomatoes', price: 'N6,500' },
                  { name: 'Chicken and Mushroom Pasta', price: 'N6,500' },
                  { name: 'Guava/Lime Glazed Beef Ribs & Silky Potato Mash with Jamaican Slaw', price: 'N7,500' },
                  { name: 'Mini Belgian Waffles with Crispy Chicken Wings', price: 'N5,500' },
                  { name: 'Oxtail with Rice and Peas, Plantain Waffle Disk', price: 'N7,500' },
                  { name: 'Asun Jollof', price: 'TBA' },
                  { name: 'Lamb Chops and Grilled Creamy Potatoes', price: 'N8,500' },
                  { name: 'Chicken Stir-fry Noodles', price: 'N5,500' },
                  { name: 'Hibachi Bowl - Special Fried Rice with Sliced Beef Steak and Drizzle of Yum-Yum Sauce', price: 'N6,500' },
                  { name: 'Ewa Agoyin Waffle', price: 'N5,000' },
                  { name: 'White Rice and Fried Palm Oil Stew with Protein Cutlets', price: 'N6,500' },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg border flex justify-between items-start gap-4 hover:shadow-md transition-all duration-300"
                    style={{ borderColor: '#E8CAB0', backgroundColor: '#FDFCFA' }}
                  >
                    <span className="text-sm lg:text-base text-gray-800 flex-1">{item.name}</span>
                    <span 
                      className="text-sm lg:text-base font-medium flex-shrink-0"
                      style={{ color: '#9F5A3B' }}
                    >
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Corporate Packs */}
            <div className="bg-white rounded-lg shadow-lg p-6 lg:p-10">
              <h3 className="text-2xl lg:text-3xl mb-6 text-center" style={{ color: '#7F371F', fontFamily: 'var(--font-headline)' }}>
                Corporate Food Branded Pack Options
              </h3>
              
              <div className="mb-8">
                <h4 className="text-lg lg:text-xl font-medium mb-4" style={{ color: '#9F5A3B' }}>
                  Available Options:
                </h4>
                <ul className="space-y-3">
                  {[
                    'Rasta Pasta, Jerk Chicken and Seasonal Sautéed Vegetables',
                    'Prawn Linguine with Cherry Tomatoes',
                    'Guava Lime Glazed Beef Ribs with Silky Potato Mash',
                    'Oxtail, Rice and Peas and Plantain Cubes',
                    'Hibachi Bowl - Special Fried Rice with Sliced Beef Steak and Drizzle of Yum-Yum Sauce',
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm lg:text-base text-gray-700">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs text-white" style={{ backgroundColor: '#9F5A3B' }}>
                        {index + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-lg mb-6" style={{ backgroundColor: '#E7E1D5' }}>
                <h4 className="text-lg font-medium mb-4" style={{ color: '#7F371F' }}>
                  Each Corporate Pack Includes:
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'A dessert option',
                    'A drink or cold pressed juice',
                    'A bottle of water',
                    'Cutlery',
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm lg:text-base text-gray-700">
                      <span style={{ color: '#9F5A3B' }}>✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="border-t pt-6 space-y-3" style={{ borderColor: '#E8CAB0' }}>
                <p className="text-sm lg:text-base text-gray-700">
                  <span className="font-medium" style={{ color: '#7F371F' }}>Minimum Order:</span> 24 units per choice, at least 50 MOQ
                </p>
                <p className="text-sm lg:text-base text-gray-700">
                  <span className="font-medium" style={{ color: '#7F371F' }}>Service Charge:</span> 15%
                </p>
                <p className="text-sm lg:text-base text-gray-700">
                  <span className="font-medium" style={{ color: '#7F371F' }}>Transport:</span> N50,000
                </p>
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