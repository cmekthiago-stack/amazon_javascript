import {renderOrderSummary} from './checkout/orderSummary.js'; 
import {renderPaymentSummary} from './checkout/paymentSummary.js';
import {renderCheckoutHeader} from './checkout/checkoutHeader.js';
import {loadProducts, loadProductsFetch} from '../data/products.js';
import {loadCart} from '../data/cart.js';
//import '../data/car-class.js';
//import '../data/backend-practice.js'
//import '../data/cart-class.js';


async function loadPage(){
  //throw 'error1';
  try {   
  await loadProductsFetch();

  await new Promise((resolve, reject) => {
    //throw 'error2';
    loadCart(() => {
      //reject('error3');
      resolve();
    });
  });

  } catch (error) {
    console.log('unexpected error occured. Please try again')
  }

  renderOrderSummary();
  renderPaymentSummary();
  renderCheckoutHeader();

}
loadPage();

/*
Promise.all([
  loadProductsFetch(),
  new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  })
  
]).then((values) => {
  console.log(values)
  renderOrderSummary();
  renderPaymentSummary();
  renderCheckoutHeader();

});
*/

/*
new Promise((resolve) => { 
  loadProducts(() => {   
    resolve();
  });

}).then(() => { 
  return new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  });

}).then(() => { 
  renderOrderSummary();
  renderPaymentSummary();
  renderCheckoutHeader();
});
*/
/*
loadProducts(() => {  
  loadCart(() => {    
  renderOrderSummary();
  renderPaymentSummary();
  renderCheckoutHeader();    
  })
});
*/