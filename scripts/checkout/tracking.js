import {getOrder} from '../../data/orders.js';
import {getProduct, loadProductsFetch} from '../../data/products.js';
import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';

async function loadPage() {
  await loadProductsFetch();

  const url = new URL(window.location.href);
  const orderId = url.searchParams.get('orderId');
  const productId = url.searchParams.get('productId');

  const order = getOrder(orderId);
  const product = getProduct(productId);

  const trackingContainer = document.querySelector('.js-order-tracking');

  if (!trackingContainer) {
    return;
  }

  if (!order || !product) {
    trackingContainer.innerHTML = `
      <a class="back-to-orders-link link-primary" href="orders.html">
        View all orders
      </a>
      <div class="delivery-date">
        Tracking information is unavailable for this order.
      </div>
      <div class="product-info">
        Please open this page from a valid order entry.
      </div>
    `;
    return;
  }

  let productDetails;
  order.products?.forEach((details) => {
    if (details.productId === product.id) {
      productDetails = details;
    }
  });

  if (!productDetails) {
    trackingContainer.innerHTML = `
      <a class="back-to-orders-link link-primary" href="orders.html">
        View all orders
      </a>
      <div class="delivery-date">
        Tracking details are not available for this item yet.
      </div>
      <div class="product-info">
        Please try again later or select a different order.
      </div>
    `;
    return;
  }

  const today = dayjs();
  const orderTime = dayjs(order.orderTime);
  const deliveryTime = dayjs(productDetails.estimatedDeliveryTime);
  const isValidRange = orderTime.isValid() && deliveryTime.isValid() && deliveryTime.diff(orderTime) > 0;
  let percentProgress = 0;

  if (isValidRange) {
    percentProgress = ((today - orderTime) / (deliveryTime - orderTime)) * 100;
  }

  const safePercent = Number.isFinite(percentProgress) ? Math.max(0, Math.min(percentProgress, 100)) : 0;
  const deliveredMessage = today < deliveryTime ? 'Arriving on' : 'Delivered on';

  const trackingHTML = `
    <a class="back-to-orders-link link-primary" href="orders.html">
      View all orders
    </a>

    <div class="delivery-date">
      ${deliveredMessage} ${
        dayjs(productDetails.estimatedDeliveryTime).format('dddd, MMMM D')
      }
    </div>

    <div class="product-info">
      ${product.name}
    </div>

    <div class="product-info">
      Quantity: ${productDetails.quantity}
    </div>

    <img class="product-image" src="${product.image}">

    <div class="progress-labels-container">
      <div class="progress-label ${
        safePercent < 50 ? 'current-status' : ''
      }">
        Preparing
      </div>
      <div class="progress-label ${
        (safePercent >= 50 && safePercent < 100) ? 'current-status' : ''
      }">
        Shipped
      </div>
      <div class="progress-label ${
        safePercent >= 100 ? 'current-status' : ''
      }">
        Delivered
      </div>
    </div>

    <div class="progress-bar-container">
      <div class="progress-bar" style="width: ${safePercent}%;"></div>
    </div>
  `;

  trackingContainer.innerHTML = trackingHTML;
}

loadPage();