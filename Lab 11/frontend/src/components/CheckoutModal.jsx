import { useState } from 'react';

export default function CheckoutModal({
  isOpen,
  total,
  onClose,
  onPlaceOrder,
}) {
  const [fullName, setFullName] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on delivery');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onPlaceOrder({
      full_name: fullName,
      street_address: streetAddress,
      city,
      payment_method: paymentMethod,
    });
    setFullName('');
    setStreetAddress('');
    setCity('');
  };

  return (
    <>
      <div className="modal-backdrop fade show"></div>
      <div className="modal fade show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header border-0">
              <h3 className="m-0">Checkout</h3>
              <button className="btn-close" onClick={onClose}></button>
            </div>
            <form className="modal-body" onSubmit={handleSubmit}>
              <input
                className="form-control mb-3"
                placeholder="Full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
              <input
                className="form-control mb-3"
                placeholder="Street address"
                value={streetAddress}
                onChange={(e) => setStreetAddress(e.target.value)}
                required
              />
              <input
                className="form-control mb-3"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
              <select
                className="form-select mb-3"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option>Cash on delivery</option>
                <option>Card</option>
                <option>UPI</option>
              </select>
              <div className="d-flex justify-content-between fs-5 mb-3">
                <span>Total</span>
                <b>${Number(total).toFixed(2)}</b>
              </div>
              <button className="btn btn-ink w-100" type="submit">
                Place order
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}