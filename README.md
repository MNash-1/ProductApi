# Product Catalog API

## 1. Project Description

The **Product Catalog API** is a simple Node.js and Express-based application that provides product information through three API endpoints. It also includes a frontend HTML page that fetches and displays product data. This project demonstrates basic API development, routing, data handling, and frontend-backend integration.

### **Technologies Used**

* Node.js
* Express.js
* JavaScript
* HTML, CSS (for frontend display)

---

## 2. Project Structure

```
product-catalog-api/
│
├── server.js
├── package.json
├── .gitignore
├── README.md
│
├── public/
│   └── index.html
│
└── data/
    └── products.js
```

---

## 3. API Documentation

### **GET /products**

* **Method:** GET
* **Description:** Returns all available products.
* **Sample Response:**

```json
[
  {
    "id": 1,
    "name": "Laptop",
    "category": "Electronics",
    "price": 45000,
    "inStock": true
  },
  {
    "id": 2,
    "name": "Smartphone",
    "category": "Electronics",
    "price": 25000,
    "inStock": true
  }
]
```

---

### **GET /products/categories**

* **Method:** GET
* **Description:** Returns a list of unique product categories.
* **Sample Response:**

```json
{
  "categories": ["Electronics", "Accessories", "Furniture"]
}
```

---

### **GET /products/instock**

* **Method:** GET
* **Description:** Returns only products that are currently in stock.
* **Sample Response:**

```json
[
  {
    "id": 1,
    "name": "Laptop",
    "category": "Electronics",
    "price": 45000,
    "inStock": true
  }
]
```

---

## 4. Installation & Setup Instructions

### **Step 1: Clone the Repository**

```
git clone https://github.com/YOUR-USERNAME/product-catalog-api.git
```

### **Step 2: Navigate into the Project**

```
cd product-catalog-api
```

### **Step 3: Install Dependencies**

```
npm install
```

### **Step 4: Start the Server**

```
node server.js
```

You should see:

```
Server is running on port 3000
```

---

## 5. Accessing the API & Frontend

### **Frontend Page**

Open in browser:

```
http://localhost:3000
```

### **Available API Endpoints**

| Endpoint               | Description                         |
| ---------------------- | ----------------------------------- |
| `/products`            | Returns all products                |
| `/products/categories` | Returns unique product categories   |
| `/products/instock`    | Returns products currently in stock |

---

## 6. GitHub Repository Link

Replace with your actual GitHub repo URL:

```
https://github.com/YOUR-USERNAME/product-catalog-api
```

---

## 7. Author Information

**Name:** Mohammed Nashwan
