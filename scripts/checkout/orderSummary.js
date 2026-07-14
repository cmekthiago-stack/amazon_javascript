import {cart, removeFromCart, updateDeliveryOption, updateQuantity} from '../../data/cart.js';
import {getProduct} from '../../data/products.js';
import { formatCurrency } from '../utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import {deliveryOptions, getDeliveryOption, calculateDeliveryDate} from '../../data/deliveryOptions.js';
import {renderPaymentSummary} from './paymentSummary.js';
import {renderCheckoutHeader} from './checkoutHeader.js';

export function renderOrderSummary() {
  let cartSummaryHTML = '';

  cart.forEach((cartItem) => {
    const productId = cartItem.productId; 
    const matchingProduct = getProduct(productId);
    const deliveryOptionId = cartItem.deliveryOptionId;
    const deliveryOption = getDeliveryOption(deliveryOptionId);
    const dateString = calculateDeliveryDate(deliveryOption);

    cartSummaryHTML += `
      <div class="cart-item-container
        js-cart-item-container
       js-cart-item-container-${matchingProduct.id}">
        <div class="delivery-date">
          Delivery date: ${dateString}
        </div>

        <div class="cart-item-details-grid">
          <img class="product-image" src="${matchingProduct.image}">

          <div class="cart-item-details">
            <div class="product-name js-product-name-${matchingProduct.id}">${matchingProduct.name}</div>
            <div class="product-price js-product-price-${matchingProduct.id}">$${formatCurrency(matchingProduct.priceCents)}</div>
            
            <div class="product-quantity js-product-quantity-${matchingProduct.id}">
              <span>Quantity: <span class="quantity-label js-quantity-label-${matchingProduct.id}">${cartItem.quantity}</span></span>
              <span class="update-quantity-link link-primary js-update-link" data-product-id="${matchingProduct.id}">Update</span>
              <input class="quantity-input js-quantity-input-${matchingProduct.id}" type="number" min="1">
              <span class="save-quantity-link link-primary js-save-link" data-product-id="${matchingProduct.id}">Save</span>
              <span class="delete-quantity-link link-primary js-delete-link js-delete-link-${matchingProduct.id}" data-product-id="${matchingProduct.id}">Delete</span>
            </div>
          </div>

          <div class="delivery-options">
            <div class="delivery-options-title js-delivery-options-title-${matchingProduct.id}-${deliveryOption.id}">Delivery Options:</div>Choose a delivery option:</div>
            ${deliveryOptionsHTML(matchingProduct, cartItem)}
          </div>
        </div>
      </div>
    `;
  });

  document.querySelector('.js-order-summary').innerHTML = cartSummaryHTML;

  renderCheckoutHeader();
  renderPaymentSummary();
  
  attachEventListeners();
}

// Delivery Options HTML
function deliveryOptionsHTML(matchingProduct, cartItem) {
  let html = '';
  
  deliveryOptions.forEach((deliveryOption) => {
    const dateString = calculateDeliveryDate(deliveryOption);
    const priceString = deliveryOption.priceCents === 0 
      ? 'FREE' 
      : `$${formatCurrency(deliveryOption.priceCents)}`;

    const isChecked = cartItem.deliveryOptionId === deliveryOption.id;

    html += `
          <div class="delivery-option js-delivery-option js-delivery-option-${matchingProduct.id}-${deliveryOption.id}"
              data-product-id="${matchingProduct.id}"
              data-delivery-option-id="${deliveryOption.id}">
            <input type="radio" 
                  ${isChecked ? 'checked' : ''} 
                  class="delivery-option-input js-delivery-option-input-${matchingProduct.id}-${deliveryOption.id}" 
                  name="delivery-option-${matchingProduct.id}">
            <div>
              <div class="delivery-option-date">${dateString}</div>
              <div class="delivery-option-price">${priceString} Shipping</div>
            </div>
          </div>
        `;
      });
  return html;
}

// Attach event listeners after rendering
function attachEventListeners() {
  // Update
  document.querySelectorAll('.js-update-link').forEach(link => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
      document.querySelector(`.js-cart-item-container-${productId}`).classList.add('is-editing-quantity');
    });
  });

  // Save
  document.querySelectorAll('.js-save-link').forEach(link => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
      const newQuantity = Number(document.querySelector(`.js-quantity-input-${productId}`).value);
      if (newQuantity > 0) {
        updateQuantity(productId, newQuantity);
        renderOrderSummary();
      }
    });
  });

  // Delete
  document.querySelectorAll('.js-delete-link').forEach(link => {
    link.addEventListener('click', () => {
      removeFromCart(link.dataset.productId);
      renderOrderSummary();
    });
  });

  // Delivery Option Change
  document.querySelectorAll('.js-delivery-option').forEach(option => {
    option.addEventListener('click', () => {
      updateDeliveryOption(option.dataset.productId, option.dataset.deliveryOptionId);
      renderOrderSummary();
    });
  });
}