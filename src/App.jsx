import { useState } from 'react';
import data from './data.js';
import List from './components/List.jsx';
import Clock from './components/Clock.jsx'
import RestAPIFetch from './components/RestAPIFetch.jsx';
function App() {
  const [people, setPeople] = useState(data); //State starts as the full array from data.js
  return (
    <>
    <div>
      <Clock></Clock>
    </div>
    <div>
      <RestAPIFetch></RestAPIFetch>
    </div>
    <main className="container">
      { <h3>{people.length} birthdays today</h3> /*heading is derived from state with people.length*/}
      <List people={people} />
      {people.length > 0 ? ( //Ternary picks which button to show
        <button onClick={() => setPeople([])}>Clear all</button> //setPeople([]) replaces the array, so React re-renders everything that uses it.
      ) : (
        <button onClick={() => setPeople(data)}>Refresh</button>
      )}
      </main>
    </>

  );
}

export default App;