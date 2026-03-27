export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Cabinet Hinges',
    description: 'Premium soft-close hinges for cabinets and wardrobes. Durable construction with smooth operation and adjustable mounting.',
    category: 'Furniture Fittings',
  },
  {
    id: '2',
    name: 'Drawer Slides',
    description: 'Heavy-duty telescopic drawer slides with full extension. Smooth gliding action with soft-close mechanism for quiet operation.',
    category: 'Furniture Fittings',
  },
  {
    id: '3',
    name: 'Door Handles',
    description: 'Contemporary door handles in various finishes. Ergonomic design with solid brass construction for lasting durability.',
    category: 'Architectural Hardware',
  },
  {
    id: '4',
    name: 'Cabinet Locks',
    description: 'Secure locking systems for cabinets and drawers. Available in cam locks, push locks, and keyed options.',
    category: 'Furniture Fittings',
  },
  {
    id: '5',
    name: 'Glass Fittings',
    description: 'Specialized hardware for glass doors and partitions. Includes patch fittings, clamps, and connectors in premium finishes.',
    category: 'Architectural Hardware',
  },
  {
    id: '6',
    name: 'Furniture Legs',
    description: 'Adjustable furniture legs and levelers. Available in multiple heights and finishes to match any design aesthetic.',
    category: 'Furniture Fittings',
  },
  {
    id: '7',
    name: 'Door Closers',
    description: 'Hydraulic door closers for controlled closing. Adjustable speed and force settings for optimal performance.',
    category: 'Architectural Hardware',
  },
  {
    id: '8',
    name: 'Shelf Supports',
    description: 'Concealed and visible shelf support systems. Strong load-bearing capacity with easy installation.',
    category: 'Furniture Fittings',
  },
  {
    id: '9',
    name: 'Floor Springs',
    description: 'Heavy-duty floor springs for glass doors. Smooth operation with adjustable closing speed and hold-open features.',
    category: 'Architectural Hardware',
  },
];

