import React, { useState, useEffect } from 'react';
import { useProducts } from './src/useFirebase';
import StoreView from './src/components/StoreView';
import AdminView from './src/components/AdminView';
import { 
  initialProducts, 
  initialBuilderData, 
  initialCardOptions, 
  initialPromos 
} from './src/data/initialData';

export default function App() {
  // Get initial view dari URL path
  const getInitialView = () => {
    const path = window.location.pathname;
    if (path.includes('/admin')) return 'admin';
    return 'store';
  };

  const [currentView, setCurrentView] = useState(getInitialView());
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { products, addProduct: handleAddProduct, updateProduct: handleUpdateProduct, deleteProduct: handleDeleteProduct, loading: productsLoading } = useProducts();

  const [builderData, setBuilderData] = useState(() => JSON.parse(localStorage.getItem('builderData')) || initialBuilderData);
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('orders')) || []);
  const [cardOptions, setCardOptions] = useState(() => JSON.parse(localStorage.getItem('cardOptions')) || initialCardOptions);
  const [promoCodes, setPromoCodes] = useState(() => JSON.parse(localStorage.getItem('promoCodes')) || initialPromos);
  const [flashSaleEndTime, setFlashSaleEndTime] = useState(() => JSON.parse(localStorage.getItem('flashSaleEnd')) || new Date().getTime() + 3600000);

  useEffect(() => localStorage.setItem('builderData', JSON.stringify(builderData)), [builderData]);
  useEffect(() => localStorage.setItem('orders', JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem('cardOptions', JSON.stringify(cardOptions)), [cardOptions]);
  useEffect(() => localStorage.setItem('promoCodes', JSON.stringify(promoCodes)), [promoCodes]);
  useEffect(() => localStorage.setItem('flashSaleEnd', JSON.stringify(flashSaleEndTime)), [flashSaleEndTime]);

  // Listen to browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      setCurrentView(path.includes('/admin') ? 'admin' : 'store');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleUpdateBuilderData = (cat, items) => setBuilderData({ ...builderData, [cat]: items });
  const handleUpdateCardOptions = (items) => setCardOptions(items);
  const handleUpdatePromo = (items) => setPromoCodes(items);

  const handleAddOrder = (order) => setOrders([order, ...orders]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, delta) => setCart(cart.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item));
  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));
  
  const totalAmount = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      {currentView === 'store' ? (
        <StoreView 
            products={products} 
            addToCart={addToCart} 
            cart={cart} 
            updateQuantity={updateQuantity} 
            removeFromCart={removeFromCart} 
            totalItems={totalItems} 
            totalAmount={totalAmount} 
            isCartOpen={isCartOpen} 
            setIsCartOpen={setIsCartOpen} 
            switchToAdmin={() => { 
              setCurrentView('admin'); 
              window.history.pushState({}, '', '/admin'); 
            }} 
            isDarkMode={isDarkMode} 
            toggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
            availablePromos={promoCodes} 
            builderData={builderData}
            cardOptions={cardOptions}
            flashSaleEndTime={flashSaleEndTime}
            handleAddOrder={handleAddOrder}
        />
      ) : (
        <AdminView 
            products={products}
            builderData={builderData}
            cardOptions={cardOptions}
            orders={orders}
            promoCodes={promoCodes}
            switchToStore={() => { 
              setCurrentView('store'); 
              window.history.pushState({}, '', '/'); 
            }}
            onAddProduct={handleAddProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeleteProduct}
            onUpdateBuilderData={handleUpdateBuilderData}
            onUpdateCardOptions={handleUpdateCardOptions}
            onUpdatePromo={handleUpdatePromo}
            setFlashSaleTime={setFlashSaleEndTime}
            isDarkMode={isDarkMode}
            toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        />
      )}
    </>
  );
}
