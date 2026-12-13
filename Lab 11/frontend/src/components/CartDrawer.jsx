export default function CartDrawer({
  isOpen,
  cartItems,
  cartTotal,
  onClose,
  onRemoveItem,
  onOpenCheckout,
}) {
  if (!isOpen) return null;

  return (
    <>
      <div
        className="offcanvas-backdrop fade show"
        onClick={onClose}
      ></div>
      <div
        className="offcanvas offcanvas-end show"
        style={{ visibility: 'visible' }}
      >
        <div className="offcanvas-header">
          <h3 className="m-0">Your cart</h3>
          <button className="btn-close" onClick={onClose}></button>
        </div>
        <div className="offcanvas-body d-flex flex-column">
          <div className="flex-grow-1 overflow-auto">
            {cartItems.length === 0 ? (
              <p className="text-secondary mt-3">
                Your cart is empty. Pick something from the shelf.
              </p>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.cart_id}
                  className="d-flex align-items-center justify-content-between py-2 border-bottom"
                >
                  <div>
                    <div className="fw-semibold">{item.name}</div>
                    <small className="text-secondary">
                      ${Number(item.price).toFixed(2)} x {item.quantity}
                    </small>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <b>${Number(item.subtotal).toFixed(2)}</b>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onRemoveItem(item.cart_id)}
                    >
                      x
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="border-top pt-3">
            <div className="d-flex justify-content-between fs-5 mb-3">
              <span>Total</span>
              <b>${Number(cartTotal).toFixed(2)}</b>
            </div>
            <button
              className="btn btn-ink w-100"
              disabled={cartItems.length === 0}
              onClick={onOpenCheckout}
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </>
  );
}