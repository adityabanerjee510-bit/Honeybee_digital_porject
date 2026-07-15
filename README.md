# 📊 Business Listings Scraper & Analytics Dashboard

A full-stack web application that scrapes business listings from **YellowPages India**, stores them in **MySQL**, exposes REST APIs using **FastAPI**, and visualizes the data through an interactive **React Dashboard**.

The project also includes a custom **CLI Tool** that allows scraping and data dumping directly from the terminal.

---

# ✨ Features

## 🔍 Web Scraper

- Scrapes business listings from YellowPages India
- Extracts:
  - Business Name
  - Category
  - City
  - Address
  - Phone Number (if available)
  - Source
- Stores data directly into MySQL

---

## ⚡ FastAPI Backend

- RESTful APIs
- Interactive Swagger Documentation
- Business Listing APIs
- Filtering APIs
- Dashboard Summary APIs
- CSV Download API
- MySQL Integration

---

## 📈 Analytics Dashboard

Built using React (JavaScript).

Features include:

- Dashboard Summary Cards
- Search Businesses
- Category Filtering
- Analytics Charts
- Source Distribution
- Recent Listings
- Business Table
- India Map Visualization
- CSV Export

---

## 💻 CLI Tool

The project contains a CLI utility located inside:

```
backend/app_main/core/cli.py
```

The CLI can be used to:

- Run the scraper
- Populate the database
- Dump scraped data

Example:

```bash
python app_main/core/cli.py scrape
```

or

```bash
python app_main/core/cli.py dump
```

---

# 🛠 Tech Stack

## Frontend

- React
- JavaScript
- Axios
- Tailwind CSS
- Recharts
- Vite

---

## Backend

- FastAPI
- Python
- SQLAlchemy
- Pydantic

---

## Database

- MySQL

---

## Web Scraping

- BeautifulSoup
- Requests
- lxml

---

# 📁 Project Structure

```
Dashboard_API
│
├── backend
│   │
│   ├── app_main
│   │   │
│   │   ├── apis
│   │   │   ├── csv_download.py
│   │   │   ├── filter.py
│   │   │   ├── query.py
│   │   │   └── summery.py
│   │   │
│   │   ├── core
│   │   │   └── cli.py
│   │   │
│   │   ├── database
│   │   │   └── database.py
│   │   │
│   │   ├── models
│   │   │   └── models.py
│   │   │
│   │   └── services
│   │       ├── scraper.py
│   │       └── __main__.py
│   │
│   ├── business_links.txt
│   ├── business.csv
│   ├── main.py
│   ├── requirements.txt
│   └── .env
│
├── frontend
│   │
│   ├── src
│   │   ├── components
│   │   ├── hooks
│   │   ├── lib
│   │   ├── pages
│   │   ├── services
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── Business_Listing.sql
└── README.md
```

---

# ⚙ Backend Setup

## Clone Repository

```bash
git clone <repository-url>

cd Dashboard_API
```

---

## Create Virtual Environment

```bash
python -m venv .venv
```

Activate

Windows

```bash
.venv\Scripts\activate
```

Linux

```bash
source .venv/bin/activate
```

---

## Install Dependencies

```bash
pip install -r requirements.txt
```

---

## Configure Environment Variables

Create a `.env` file inside the backend folder.

Example:

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=business_listing
DB_USER=root
DB_PASSWORD=your_password
```

---

## Run Backend

```bash
uvicorn main:app --reload
```

Backend URL

```
http://127.0.0.1:8000
```

Swagger Documentation

```
http://127.0.0.1:8000/docs
```

---

# 🎨 Frontend Setup

Navigate to frontend.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Run.

```bash
npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

# 🖥 CLI Commands

Run Scraper

```bash
python app_main/core/cli.py scrape
```

Dump Data

```bash
python app_main/core/cli.py dump
```

---

# 📡 API Endpoints

| Method | Endpoint | Description |
|----------|----------------|----------------------------|
| GET | /query | Get all businesses |
| GET | /filter | Filter businesses |
| GET | /summary | Dashboard summary |
| GET | /export/csv | Download CSV |
| GET | /docs | Swagger Documentation |

---

# 🗄 Database

The application stores all scraped business listings inside a MySQL database.

Fields include:

- Business Name
- Category
- City
- Address
- Phone Number
- Source

A complete SQL dump (`Business_Listing.sql`) is included for easy database restoration.

---

# 📦 CSV Export

Users can export all business listings into CSV directly from the dashboard or through the FastAPI endpoint.

---

# ⚠ Challenges Faced

Some challenges encountered during development were:

- Scraping inconsistent HTML structures.
- Handling missing phone numbers and addresses.
- Avoiding duplicate database entries.
- Connecting React with FastAPI APIs.
- Designing responsive dashboard components.
- Visualizing data on an India map.
- Building a reusable CLI utility for scraping and dumping data.

---

# 🚀 Future Improvements

- Scheduled Scraping
- Background Tasks
- Authentication
- Pagination
- Multiple Business Sources
- Advanced Filters
- Docker Support
- Excel/PDF Export
- Real-time Dashboard Updates

---

# 👨‍💻 Author

**Aditya Banerjee**

Python Backend Developer

FastAPI • React • MySQL • Web Scraping

---

# 📄 License

This project was developed as part of a Python Backend Developer Internship Assignment and is intended for educational and evaluation purposes.
