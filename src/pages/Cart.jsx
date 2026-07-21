import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Cart.css';

export default function Cart() {
  const { items, updateQuantity, removeItem, totalPrice, clearCart } = useCart();
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  function handleCheckout() {
    if (items.length === 0) return;
    setShowCheckoutModal(true);
  }

  function downloadInvoice() {
    const now = new Date();
    const dateStr = now.toLocaleDateString();
    const timeStr = now.toLocaleTimeString();

    const itemsHtml = items
      .map(
        (i) => `
        <tr>
          <td>${i.name}</td>
          <td>${i.quantity}</td>
          <td>$${i.price.toFixed(2)}</td>
          <td>$${(i.price * i.quantity).toFixed(2)}</td>
        </tr>`
      )
      .join('');

    const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<title>Wick &amp; Bloom Invoice</title>
<style>
  body { font-family: 'Georgia', serif; color: #3B2A22; padding: 40px; }
  h1 { color: #C97D5D; }
  table { width: 100%; border-collapse: collapse; margin-top: 20px; }
  th, td { text-align: left; padding: 8px; border-bottom: 1px solid #e4d9cb; }
  .total { font-weight: bold; font-size: 18px; margin-top: 20px; }
  .meta { color: #6b5c50; margin-top: 4px; }
</style>
</head>
<body>
  <h1>Wick &amp; Bloom</h1>
  <p class="meta">Date: ${dateStr} &nbsp;|&nbsp; Time: ${timeStr}</p>
  <p class="meta">Thank you for supporting Wick &amp; Bloom!</p>
  <table>
    <thead>
      <tr><th>Item</th><th>Qty</th><th>Price</th><th>Subtotal</th></tr>
    </thead>
    <tbody>
      ${itemsHtml}
    </tbody>
  </table>
  <p class="total">Total: $${totalPrice.toFixed(2)}</p>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wick-and-bloom-invoice-${Date.now()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    finishOrder();
  }

  function finishOrder() {
    setShowCheckoutModal(false);
    setOrderComplete(true);
    clearCart();
  }

  return (
    <div className="cart-page">
      <h1 className="cart-title">Your Cart</h1>

      {items.length === 0 && !orderComplete && (
        <p className="cart-empty">Your cart is empty. Go add some candles!</p>
      )}

      {orderComplete && (
        <p className="cart-empty">Your order has been placed. Thank you!</p>
      )}

      {items.length > 0 && (
        <div className="cart-list">
          {items.map((item) => (
            <div className="cart-row" key={item.id}>
              <div className="cart-row-info">
                <p className="cart-item-name">{item.name}</p>
                {item.details && (
                  <p className="cart-item-details">
                    {item.details.jar}, {item.details.wick}, {item.details.label}
                    {item.details.stickers?.length
                      ? `, Stickers: ${item.details.stickers.join(', ')}`
                      : ''}
                  </p>
                )}
                <p className="cart-item-price">${item.price.toFixed(2)} each</p>
              </div>
              <div className="cart-row-controls">
                <div className="qty-stepper">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    +
                  </button>
                </div>
                <p className="cart-row-subtotal">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                <button className="remove-btn" onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <div className="cart-footer-summary">
          <div className="cart-total-row">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <button className="checkout-btn" onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      )}

      {showCheckoutModal && (
        <div className="modal-overlay" onClick={() => setShowCheckoutModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <p>
              Thank you for supporting Wick &amp; Bloom! Do you want to download an
              invoice of your purchase?
            </p>
            <div className="modal-actions">
              <button onClick={downloadInvoice}>Yes</button>
              <button className="modal-no" onClick={finishOrder}>
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}