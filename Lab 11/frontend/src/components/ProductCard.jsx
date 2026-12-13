export default function ProductCard({ product, onAddToCart }) {
  const imageSrc = product.image_url.replace('./', '/');

  return (
    <div className="col-md-6 col-lg-4 p-lg-2">
      <article className="item">
        <div className="ratio img-box" style={{ '--bs-aspect-ratio': '70%' }}>
          <img src={imageSrc} alt={product.name} />
          <div className="hover-story">{product.hover_story}</div>
        </div>
        <div className="pt-3">
          <span className="tag">{product.tag}</span>
          <h3 className="h5 mt-2 mb-2">{product.name}</h3>
          <div className="d-flex justify-content-between align-items-center">
            <b>${Number(product.price).toFixed(2)}</b>
            <button
              className="btn btn-ink btn-sm"
              onClick={() => onAddToCart(product)}
            >
              Add to cart
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}