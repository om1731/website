import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

type MenuItem = {
  name: string;
  description: string;
  price: string;
  tag?: string;
  vegan?: boolean;
  image: string;
};

type Category = {
  id: string;
  label: string;
  items: MenuItem[];
};

const categories: Category[] = [
  {
    id: 'coffee',
    label: 'Specialty Coffee',
    items: [
      {
        name: 'Signature Latte',
        description: 'Velvety espresso with steamed whole milk and house-made vanilla syrup.',
        price: '$5.50',
        tag: 'Fan Favorite',
        image: '/airo-assets/images/menu/signature-latte',
      },
      {
        name: 'Cortado',
        description: 'Equal parts espresso and warm milk — bold, balanced, beautiful.',
        price: '$4.75',
        image: '/airo-assets/images/menu/cortado',
      },
      {
        name: 'Honey Oat Latte',
        description: 'Espresso, oat milk, and a drizzle of local wildflower honey.',
        price: '$6.00',
        vegan: true,
        image: '/airo-assets/images/menu/honey-oat-latte',
      },
      {
        name: 'Cappuccino',
        description: 'Classic double shot with thick, dry foam. Simple and perfect.',
        price: '$4.50',
        image: '/airo-assets/images/menu/cappuccino',
      },
      {
        name: 'Flat White',
        description: 'Ristretto shots with microfoam milk. Rich, smooth, and strong.',
        price: '$5.25',
        image: '/airo-assets/images/menu/flat-white',
      },
      {
        name: 'Matcha Latte',
        description: 'Ceremonial-grade matcha whisked with steamed oat or whole milk.',
        price: '$5.75',
        vegan: true,
        image: '/airo-assets/images/menu/matcha-latte',
      },
    ],
  },
  {
    id: 'cold',
    label: 'Cold Drinks',
    items: [
      {
        name: 'Cold Brew',
        description: 'Slow-steeped 18 hours. Smooth, bold, and served over ice.',
        price: '$5.00',
        tag: 'All Day',
        vegan: true,
        image: '/airo-assets/images/menu/cold-brew',
      },
      {
        name: 'Iced Caramel Latte',
        description: 'Double espresso, cold milk, and house caramel over ice.',
        price: '$5.75',
        image: '/airo-assets/images/menu/iced-caramel-latte',
      },
      {
        name: 'Sparkling Lemonade',
        description: 'Fresh-squeezed lemon, cane sugar, and sparkling water.',
        price: '$4.25',
        vegan: true,
        image: '/airo-assets/images/menu/sparkling-lemonade',
      },
      {
        name: 'Iced Matcha',
        description: 'Ceremonial matcha shaken with oat milk and a touch of honey.',
        price: '$5.75',
        vegan: true,
        image: '/airo-assets/images/menu/iced-matcha',
      },
      {
        name: 'Strawberry Refresher',
        description: 'House-made strawberry syrup, lemon, and sparkling water.',
        price: '$4.50',
        vegan: true,
        image: '/airo-assets/images/menu/strawberry-refresher',
      },
    ],
  },
  {
    id: 'pastries',
    label: 'Fresh Pastries',
    items: [
      {
        name: 'Butter Croissant',
        description: 'Flaky, golden, and baked fresh every morning. Classic for a reason.',
        price: '$4.00',
        tag: 'Baked Daily',
        image: '/airo-assets/images/menu/butter-croissant',
      },
      {
        name: 'Almond Croissant',
        description: 'Twice-baked with almond cream and toasted sliced almonds.',
        price: '$4.75',
        image: '/airo-assets/images/menu/almond-croissant',
      },
      {
        name: 'Blueberry Scone',
        description: 'Tender crumb, bursting blueberries, and a vanilla glaze.',
        price: '$3.75',
        image: '/airo-assets/images/menu/blueberry-scone',
      },
      {
        name: 'Banana Bread',
        description: 'Moist, warmly spiced, and made with overripe bananas. Vegan option available.',
        price: '$3.50',
        vegan: true,
        image: '/airo-assets/images/menu/banana-bread',
      },
      {
        name: 'Cinnamon Roll',
        description: 'Soft, pillowy dough with brown sugar filling and cream cheese frosting.',
        price: '$5.00',
        tag: 'Weekend Special',
        image: '/airo-assets/images/menu/cinnamon-roll',
      },
    ],
  },
  {
    id: 'food',
    label: 'Sandwiches & Bites',
    items: [
      {
        name: 'Avocado Toast',
        description: 'Smashed avocado on toasted sourdough with chili flakes, lemon, and microgreens.',
        price: '$9.00',
        tag: 'Best Seller',
        vegan: true,
        image: '/airo-assets/images/menu/avocado-toast',
      },
      {
        name: 'Turkey Pesto Sandwich',
        description: 'Sliced turkey, fresh mozzarella, basil pesto, and sun-dried tomatoes on ciabatta.',
        price: '$11.50',
        image: '/airo-assets/images/menu/turkey-pesto-sandwich',
      },
      {
        name: 'Caprese Panini',
        description: 'Fresh mozzarella, heirloom tomato, basil, and balsamic glaze — pressed warm.',
        price: '$10.00',
        image: '/airo-assets/images/menu/caprese-panini',
      },
      {
        name: 'Egg & Cheese Croissant',
        description: 'Scrambled egg, aged cheddar, and chive butter on a warm croissant.',
        price: '$8.50',
        tag: 'Morning Fave',
        image: '/airo-assets/images/menu/egg-cheese-croissant',
      },
      {
        name: 'Grain Bowl',
        description: 'Farro, roasted seasonal vegetables, tahini dressing, and toasted seeds.',
        price: '$12.00',
        vegan: true,
        image: '/airo-assets/images/menu/grain-bowl',
      },
    ],
  },
];

function itemId(name: string) {
  return name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('coffee');
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());
  const { addItem } = useCart();
  const current = categories.find((c) => c.id === activeCategory)!;

  function handleAdd(item: MenuItem) {
    const id = itemId(item.name);
    addItem({
      id,
      name: item.name,
      price: parseFloat(item.price.replace('$', '')),
      image: item.image,
    });
    setAddedIds((prev) => new Set(prev).add(id));
    setTimeout(() => {
      setAddedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 1500);
  }

  return (
    <>
      <title>Menu — Brew & Co. Seattle</title>
      <meta
        name="description"
        content="Explore the Brew & Co. menu — specialty coffee, cold drinks, fresh pastries, and sandwiches made daily in Seattle."
      />

      {/* Hero */}
      <section className="relative h-72 md:h-96 flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('/airo-assets/images/pages/menu/hero')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A0E]/85 via-[#2C1A0E]/40 to-transparent" />
        <div className="relative container mx-auto px-6 pb-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-secondary text-sm font-medium tracking-widest uppercase"
          >
            Brewed Fresh Daily
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-4xl md:text-6xl font-bold text-white mt-1"
          >
            Our Menu
          </motion.h1>
        </div>
      </section>

      {/* Category Tabs */}
      <div className="sticky top-[72px] z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="mb-10">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
                  {current.label}
                </h2>
                <div className="h-1 w-12 bg-secondary rounded-full mt-3" />
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {current.items.map((item) => {
                  const id = itemId(item.name);
                  const added = addedIds.has(id);
                  return (
                    <motion.div
                      key={item.name}
                      variants={fadeUp}
                      whileHover={{ y: -4, transition: { duration: 0.2 } }}
                      className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
                    >
                      {/* Item Photo */}
                      <div className="relative h-48 overflow-hidden bg-muted">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {item.tag && (
                          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                            {item.tag}
                          </span>
                        )}
                        {item.vegan && (
                          <span className="absolute top-3 right-3 inline-flex items-center gap-1 bg-background/90 text-accent text-xs font-medium px-2.5 py-1 rounded-full shadow-sm">
                            <Leaf size={10} /> Vegan
                          </span>
                        )}
                      </div>

                      {/* Item Info */}
                      <div className="p-5 flex flex-col flex-1">
                        <div className="flex justify-between items-start gap-3 mb-1.5">
                          <h3 className="font-heading text-lg font-bold text-card-foreground leading-tight">
                            {item.name}
                          </h3>
                          <span className="text-primary font-bold text-base shrink-0">{item.price}</span>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                          {item.description}
                        </p>

                        {/* Add to Cart */}
                        <button
                          onClick={() => handleAdd(item)}
                          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                            added
                              ? 'bg-accent text-white scale-95'
                              : 'bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95'
                          }`}
                        >
                          {added ? (
                            <>
                              <ShoppingBag size={14} /> Added!
                            </>
                          ) : (
                            <>
                              <Plus size={14} /> Add to Order
                            </>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Footer Note */}
      <section className="py-12 bg-muted border-t border-border">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            All items are made fresh daily. Seasonal specials and rotating pastries may vary.
            Ask your barista about allergen information or dairy-free substitutions.
          </p>
        </div>
      </section>
    </>
  );
}
