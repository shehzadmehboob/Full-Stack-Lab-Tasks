import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ShopSection from './components/ShopSection';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import AuthView from './components/AuthView';

const API_URL = 'http://localhost:3000/api';

export default function App() {
  const [products, setProducts] = useState([]);
  const [selectedTag, setSelectedTag] = useState('All');
  const [view, setView] = useState('home');
  const [currentUser, setCurrentUser] = useState(null);
  const [token, setToken] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    const query = selectedTag === 'All' ? '' : `?tag=${selectedTag}`;
    fetch(`${API_URL}/products${query}`)
      .then((res) => res.json())
      .then((json) => setProducts(json.data || []));
  }, [selectedTag]);

  const loadCart = async (userId, authToken) => {
    const res = await fetch(`${API_URL}/cart/${userId}`, {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    const json = await res.json();
    if (json.success) {
      setCartItems(json.data.items);
      setCartTotal(json.data.total);
    }
  };

  const handleAuth = async (mode, payload) => {
    const res = await fetch(`${API_URL}/users/${mode}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!json.success) {
      const msg = Array.isArray(json.error)
        ? json.error.join(', ')
        : json.error;
      throw new Error(msg || 'Authentication failed');
    }

    if (mode === 'signup') {
      await handleAuth('login', {
        email: payload.email,
        password: payload.password,
      });
      return;
    }

    setCurrentUser(json.data.user);
    setToken(json.data.token);
    await loadCart(json.data.user.id, json.data.token);
    setView('home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setToken('');
    setCartItems([]);
    setCartTotal(0);
  };

  const handleAddToCart = async (product) => {
    if (!currentUser) {
      setView('login');
      return;
    }

    await fetch(`${API_URL}/cart/items`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        user_id: currentUser.id,
        product_id: product.id,
        quantity: 1,
      }),
    });

    await loadCart(currentUser.id, token);
    setIsCartOpen(true);
  };

  const handleRemoveItem = async (cartId) => {
    await fetch(`${API_URL}/cart/items/${cartId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await loadCart(currentUser.id, token);
  };

  const handlePlaceOrder = async (orderDetails) => {
    const res = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        user_id: currentUser.id,
        ...orderDetails,
      }),
    });
    const json = await res.json();
    if (json.success) {
      setIsCheckoutOpen(false);
      await loadCart(currentUser.id, token);
      alert(`Order #${json.data.order.id} placed successfully!`);
    }
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Navbar
        currentUser={currentUser}
        cartCount={cartCount}
        onNavigate={setView}
        onOpenCart={() => setIsCartOpen(true)}
        onLogout={handleLogout}
      />

      {view === 'home' ? (
        <>
          <Hero onSelectTag={setSelectedTag} />
          <ShopSection
            products={products}
            selectedTag={selectedTag}
            onSelectTag={setSelectedTag}
            onAddToCart={handleAddToCart}
          />
          <section className="py-5 story-band" id="story">
            <div className="container">
              <div className="row align-items-center g-5">
                <div className="col-lg-5">
                  <div
                    className="ratio img-box"
                    style={{ '--bs-aspect-ratio': '110%' }}
                  >
                    <img
                      src="/img/story.png"
                      alt="Our story"
                    />
                  </div>
                </div>
                <div className="col-lg-6 offset-lg-1">
                  <h2>Started with a single brick.</h2>
                  <p className="mt-3">
                    Quirkbox began on a messy desk, with one half-built model
                    and a friend who kept asking where to find gifts that
                    actually felt personal.
                  </p>
                  <p>
                    We stopped sorting things by price and started sorting them
                    by people. Now every item on the shelf is picked for a type:
                    the builder, the collector, the prankster, the thinker and
                    the explorer.
                  </p>
                  <p className="mb-0">
                    Small things, chosen with care, for someone who'll actually
                    smile at them.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="py-5" id="reviews">
            <div className="container">
              <h2 className="mb-4">What people say</h2>
              <div className="row g-4">
                <div className="col-md-4">
                  <div className="review">
                    <p>
                      "Built the space shuttle in one weekend. My desk finally
                      looks like me."
                    </p>
                    <small className="text-secondary">Sarim, Builder</small>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="review">
                    <p>
                      "The banana minion is now in charge of my monitor. Zero
                      regrets."
                    </p>
                    <small className="text-secondary">Ahmed, Prankster</small>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="review">
                    <p>
                      "Ordered a puzzle cube for a friend. It arrived fast and
                      he can't put it down."
                    </p>
                    <small className="text-secondary">Rafi, Thinker</small>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        <AuthView
          mode={view}
          onSwitchMode={setView}
          onSubmitAuth={handleAuth}
        />
      )}

      <footer className="py-4 text-center text-secondary">
        <small>&copy; 2026 Quirkbox. Small things, big personality.</small>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        cartItems={cartItems}
        cartTotal={cartTotal}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveItem}
        onOpenCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        total={cartTotal}
        onClose={() => setIsCheckoutOpen(false)}
        onPlaceOrder={handlePlaceOrder}
      />
    </>
  );
}