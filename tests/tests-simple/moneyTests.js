import {formatCurrency} from '../../scripts/utils/money.js';



console.log('test suite: formatCurrency')

console.log('Converts cents to dollars');

if(formatCurrency(1095) === '10.95') {
  console.log('Passed');
} else {
  console.log('Failed');
}


console.log('Rounds cents to nearest cent');

if(formatCurrency(1000.50) === '10.01') {
  console.log('Passed');
} else {
  console.log('Failed');
}

console.log('Rounds it to the nearest dollar');

if(formatCurrency(1000.04) === '10.00') {
  console.log('Passed');
} else {
  console.log('Failed');
}

if(formatCurrency(2000.04) === '20.00') {
  console.log('Passed');
} else {
  console.log('Failed');
}


console.log('Works with zeros');

if(formatCurrency(0) === '0.00') {
  console.log('Passed');
} else {
  console.log('Failed');
}

console.log('Handles negative amount');

if(formatCurrency(-1000) === '-10.00') {
  console.log('Passed');
} else {
  console.log('Failed');
}
