# ⏱️ React Stopwatch App

A clean and modern **Stopwatch Application** built using **React.js**.  
It allows you to start, stop, and reset time with a smooth UI.

---


## 🌐 Live Demo

https://stop-watch-rho-cyan.vercel.app/

---

## 🚀 Features

- ▶️ Start timer  
- ⏸️ Stop timer  
- 🔄 Reset timer  
- ⏱️ Time formatted as `MM:SS`  
- ⚡ Uses React Hooks (`useState`, `useRef`, `useEffect`)  
- 🧠 Prevents multiple intervals (optimized logic)  

---

## 🛠️ Tech Stack

- React.js  
- JavaScript  
- CSS  

---

## 📂 Project Structure

```
Stopwatch-App/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
├── index.html
├── package.json
```

---

## ⚙️ How It Works

- `useState` → manages time  
- `useRef` → stores interval ID  
- `setInterval()` → increments time every second  
- `clearInterval()` → stops timer  

```javascript
intervalIDRef.current = setInterval(() => {
  setTime(prev => prev + 1);
}, 1000);
```

---

## 🧑‍💻 Run Locally

```bash
git clone https://github.com/your-username/react-stopwatch.git
cd react-stopwatch
npm install
npm run dev
```

---

## 🚀 Build for Production

```bash
npm run build
```

---

## ✨ Future Improvements

- ⏰ Add milliseconds support  
- 🎨 Dark/Light mode toggle  
- 📱 Mobile optimized UI  
- 🔊 Add sound on stop/reset  

---

## 👨‍💻 Author

**Mahtab Alam**  
Aspiring Software Developer | AI Enthusiast  

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!