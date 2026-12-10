import { useState, useEffect } from 'react'

const Clock = () => {
    const [time, setTime] = useState(new Date())
    //initial value is the curren time


    useEffect(() => {
      const id = setInterval(() => {
        setTime(new Date())
      }, 1000);
      //updates the time id ever second
      return () => {
        clearInterval(id)
        //clears the interval so there are not multiple
        // instances of setInterval running in the browser
    }
  }, [])
  //repeats once after the page renders
  /*What happens in Order:
  1. React calls your component function (render)
  2. React updates the page (the DOM)
  3. The browser paints the screen, so the user sees it
  4. React runs your effects setup 

  After that every time the component re-renders React checks the dependency array. If something in it changed. React runs the old cleanup, and the new setup. If nothing changed, it skips the effect. When the component leaves the screen(unmounts component) React turns the cleanup one last time
  */
  return (
    <>
    <h1>{time.toLocaleDateString()}</h1>
    <h1>{time.toLocaleTimeString()}</h1>
    </>
  )
}

export default Clock