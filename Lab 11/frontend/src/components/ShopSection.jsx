import ProductCard from './ProductCard';

export default function ShopSection({
  products,
  selectedTag,
  onSelectTag,
  onAddToCart,
}) {
  const categories = [
    'All',
    'Builder',
    'Collector',
    'Prankster',
    'Thinker',
    'Explorer',
  ];

  return (
    <main className="container py-5 mt-4" id="shop">
      <div className="d-flex flex-wrap justify-content-between align-items-end mb-4 gap-3">
        <div>
          <h2 className="mb-1">The shelf</h2>
          <p className="text-secondary mb-0">
            Hover over anything to hear its little story.
          </p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              className={`btn btn-sm ${
                selectedTag === category ? 'btn-ink' : 'btn-line'
              }`}
              onClick={() => onSelectTag(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="row g-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </main>
  );
}