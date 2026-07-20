# Delivery Options & Date Calculator

A lightweight JavaScript module for managing delivery options and calculating accurate **estimated delivery dates** by skipping weekends.

Built for e-commerce and checkout flows.

## ✨ Features

- Predefined delivery options (Standard, Express, Next Day)
- Automatic delivery date calculation
- Skips weekends (Saturday & Sunday)
- Clean and reusable utility functions
- Lightweight (uses **Day.js**)

## 📦 Installation

```bash
# If using in a project with npm
npm install dayjs
🚀 Usage
1. Import the module
JavaScriptimport { 
  deliveryOptions, 
  getDeliveryOption, 
  validDeliveryOption, 
  calculateDeliveryDate 
} from './deliveryOptions.js';


### 3. Available Delivery Options

| ID | Delivery Days | Price     | Type         |
|----|---------------|-----------|--------------|
| 1  | 7 days        | Free      | Standard     |
| 2  | 3 days        | $4.99     | Express      |
| 3  | 1 day         | $9.99     | Next Day     |

## 📁 Project Files

- `deliveryOptions.js` — Main module (delivery options + date calculator)

## 🛠 Technologies

- **JavaScript (ES6 Modules)**
- [Day.js](https://day.js.org/) — Modern lightweight date library

## 🔮 Future Enhancements

- Public holiday support (Kenya & other African countries)
- Multi-country delivery calculation
- Integration with `date-holidays` library
- Support for custom start dates



