# Abokichi Website Assignment

This project is a website I built for an assignment. The goal was to take a design reference (Adobe XD screenshots) and turn it into a working, multi-page website using code.

## The Task
I was given a set of design images for a food product website called "Abokichi." My job was to:
1. Replicate the design exactly using HTML and CSS.
2. Make the buttons and links work.
3. Build a working shopping cart and product filter system using JavaScript.

## Technologies Used
* **HTML5:** For the structure of the pages.
* **CSS3:** For styling, layout, and making sure images look good.
* **JavaScript:** For the logic (cart, sorting, searching, and currency).

## How I Solved the Problems

Here is a breakdown of the challenges I faced and how I fixed them:

### 1. Page Navigation
I created separate HTML files for the **Home** (`index.html`), **Shop** (`products.html`), **Product Details** (`detail.html`), and **Cart** (`cart.html`). I linked them together so clicking on a product takes you to its specific page.

### 2. The Shopping Cart
I needed the cart to remember items even if the page was refreshed.
* **Solution:** I used the browser's `localStorage`. When you click "Add to Cart," it saves the item to a list in the browser's memory. The Cart page reads this list to display the items and calculate the total price.

### 3. Filtering and Sorting
The user needed to filter products (by category or rating) and sort them (by price or name).
* **Solution:** I stored all product data in a JavaScript array. When a user clicks a filter checkbox or changes the sort dropdown, my code filters that array and updates the HTML to show only the matching products.

### 4. Image Sizing
The images I had were all different sizes, which made the layout look messy.
* **Solution:** I used the CSS property `object-fit: cover` and `object-fit: contain`. This forces images to fill their boxes neatly without stretching or squishing, no matter what size the original photo is.

### 5. Layout Issues (Sticky Footer & Zoom)
The footer was floating up in the middle of the screen on empty pages, and the layout broke when zooming out.
* **Solution:** I used CSS Flexbox to force the footer to always stay at the bottom. I also added a `max-width` container (1200px) to the Hero section so the text and images stay centered and don't drift apart on wide screens.

## Features Added
* **Working Cart:** You can add items, remove them, and see the total cost.
* **Search Bar:** You can type a product name to find it instantly.
* **Currency Converter:** You can switch between USD, EUR, and RS, and the prices update automatically.
* **View Toggle:** You can switch the product list between a Grid view and a List view.
* **Sticky Footer:** The footer always stays at the bottom of the page.

## How to Run This Project
1.  Download or clone this repository.
2.  Open the folder.
3.  Double-click `index.html` to open it in your web browser.
