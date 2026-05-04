import { useRef, useState, useEffect } from 'react'

// stop watch: start , stop , reset

function App() {

  const [time, setTime] = useState(0);
  const intervalIDRef = useRef(null);

  function handleStart() {
    if (intervalIDRef.current !== null) return;

    intervalIDRef.current = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);
  }

  function handleStop() {
    clearInterval(intervalIDRef.current);
    intervalIDRef.current = null;
  }

  function handleReset() {
    clearInterval(intervalIDRef.current);
    intervalIDRef.current = null;
    setTime(0);
  }

  const formatTime = (time) =>{
    const minutes = Math.floor(time/60);
    const seconds = time % 60;
    return `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;

  };

  // 🔥 Cleanup (important)
  useEffect(() => {
    return () => clearInterval(intervalIDRef.current);
  }, []);

  return (
    <>
      {/* <h1>StopWatch: {time}</h1> */}
      <h1>StopWatch: {formatTime(time)}</h1>
      <div>
        <button onClick={handleStart}>Start</button>
        <button onClick={handleStop}>Stop</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </>
  );
}

export default App;