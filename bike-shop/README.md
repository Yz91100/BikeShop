# Bike Shop E-Commerce Application

This project is a Vue.js-based e-commerce application for bikes and accessories. It allows users to browse a catalog, manage a shopping cart, and contact the shop.

## Features

- **Catalog of Bikes and Accessories**: Users can view and filter a variety of bikes and accessories.
- **Shopping Cart**: Users can add items to their cart and manage their selections.
- **Contact Form**: Users can reach out to the e-shop through a contact form.

## Project Structure

```
bike-shop
├── src
│   ├── assets
│   │   └── styles
│   │       └── main.css
│   ├── components
│   │   ├── Header.vue
│   │   ├── NavBar.vue
│   │   ├── Footer.vue
│   │   ├── ProductCard.vue
│   │   ├── CartItem.vue
│   │   └── ContactForm.vue
│   ├── views
│   │   ├── HomeView.vue
│   │   ├── CatalogView.vue
│   │   ├── CartView.vue
│   │   └── ContactView.vue
│   ├── router
│   │   └── index.js
│   ├── store
│   │   └── index.js
│   ├── data
│   │   ├── bikes.js
│   │   └── accessories.js
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd bike-shop
   ```
3. Install dependencies:
   ```
   npm install
   ```

## Usage

To run the application, use the following command:
```
npm run dev
```

Visit `http://localhost:3000` in your browser to view the application.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.