import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import Holidays from 'date-holidays';

const holidays = new Holidays();

export function calculateDeliveryDate(deliveryOption, countryCode = 'KE') {
  let remainingDays = deliveryOption.deliveryDays;
  let deliveryDate = dayjs();

  holidays.init(countryCode);

  while (remainingDays > 0) {
    deliveryDate = deliveryDate.add(1, 'day');

    const isWeekendDay = deliveryDate.day() === 0 || deliveryDate.day() === 6;
    const isHoliday = holidays.isHoliday(deliveryDate.toDate());

    if (!isWeekendDay && !isHoliday) {
      remainingDays--;
    }
  }

  return deliveryDate.format('dddd, MMMM D');
}

export const deliveryOptions = [{
  id: '1',
  deliveryDays: 7,
  priceCents: 0
}, {
  id: '2',
  deliveryDays: 3,
  priceCents: 499
}, {
  id: '3',
  deliveryDays: 1,
  priceCents: 999
}];

export function getDeliveryOption(deliveryOptionId) {
  let deliveryOption;

  deliveryOptions.forEach((option) => {
    if (option.id === deliveryOptionId) {
      deliveryOption = option;
    }
  });

  return deliveryOption || deliveryOptions[0];
}

export function validDeliveryOption(deliveryOptionId) {
  let found = false;

  deliveryOptions.forEach((option) => {
    if (option.id === deliveryOptionId) {
      found = true;
    }
  });

  return found;
}
