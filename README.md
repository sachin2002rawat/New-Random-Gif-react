#  Random GIFs Generator 

A fun React app that fetches random GIFs from the [Giphy API](https://developers.giphy.com/).  
You can either generate a completely random GIF or search for GIFs by entering a tag.  

---

## 🚀 Features
- Generate random GIFs with a button click.
- Search GIFs by tag (e.g., "cat", "dog", "coding").
- Beautiful UI with TailwindCSS styling.
- Loading spinner while fetching data.
- Responsive design.

---

## 🛠️ Tech Stack
- **React + Vite**
- **TailwindCSS**
- **Axios**
- **Giphy API**

---

## 📂 Project Structure

├── src
│ ├── components
│ │ ├── Random.jsx # Random GIF generator
│ │ ├── Tag.jsx # Tagged GIF generator
│ │ └── Spinner.jsx # Loader component
│ ├── hooks
│ │ └── useGif.js # Custom hook for fetching data
│ ├── App.jsx # Main app component
│ ├── main.jsx
│ └── index.css


### 🧑‍💻 Concepts Used
- **useEffect** → to fetch GIFs from the Giphy API when components mount or when triggered.  
- **Custom Hook (useGif)** → for reusable logic to fetch and manage GIF data.  
---

## 🔑 Setup & Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/random-gif-generator.git
   cd random-gif-generator

SCREENSHOT
<img width="1920" height="1080" alt="Screenshot (1261)" src="https://github.com/user-attachments/assets/ecd13e6e-8066-4e5b-bfa7-5f80dc47140e" />


