# ✨ TasKue - Material Expressive Scheduler

![License](https://img.shields.io/badge/license-MIT-blue.svg) ![Status](https://img.shields.io/badge/status-Active-success.svg) ![UI](https://img.shields.io/badge/design-Material%20You-purple.svg)

**TasKue** is a modern, AAA-grade task management application designed with **Material Expressive (Material 3)** principles. It combines a stunning "Material You" aesthetic with robust scheduling features, offering a fluid and responsive experience for organizing your life.

## 🌟 Key Features

### 🎨 AAA Visual Experience
-   **Material You Design**: Dynamic color schemes (Deep Violet & Vibrant Coral) that feel premium and modern.
-   **Glassmorphism**: Sleek, translucent surfaces with background blurs.
-   **Micro-interactions**: Smooth animations for adding, completing, and deleting tasks.
-   **Dark Mode**: Fully supported, high-contrast dark theme for comfortable night usage.

### ⚡ Powerful Functionality
-   **Smart Scheduling**: Set deadlines and track time remaining automatically.
-   **Priority Management**: Categorize tasks by Priority (High/Normal/Low) with visual badges.
-   **Resilient Architecture**:
    -   **Offline Mode**: Automatically switches to in-memory storage if the database is unreachable.
    -   **Real-time Progress**: Visual progress bar tracks your daily completion rate.

## 🛠 Tech Stack

-   **Frontend**: Vanilla JavaScript (ES6+), CSS3 Variables, Glassmorphism, Material Symbols.
-   **Backend**: Node.js, Express.js.
-   **Database**: MongoDB (Atlas) with Mongoose ODM.

## 🚀 Getting Started

### Prerequisites
-   Node.js installed.
-   A MongoDB Atlas URI (optional, falls back to offline mode).

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/taskue.git
    cd taskue
    ```

2.  **Setup Backend**
    ```bash
    cd todo-backend
    npm install
    ```

3.  **Configure Environment**
    Create a `.env` file in `todo-backend`:
    ```env
    MONGO_URI="your_mongodb_connection_string"
    PORT=4000
    ```

4.  **Run the App**
    Start the backend server:
    ```bash
    npm start
    ```
    Then, open `todo-app/index.html` in your browser.

## 📸 Screenshots

<img width="1919" height="902" alt="image" src="https://github.com/user-attachments/assets/2023e2ff-89a1-48d6-aa01-eb1958e15f5a" />


## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License
This project is open source and available under the [MIT License](LICENSE).
