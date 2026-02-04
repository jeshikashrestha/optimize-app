import React,{ Suspense, useCallback, useState }from 'react';
import ExpensiceCalculation from './components/ExpensiceCalculation';
import { Button } from './components/ui/button';
import Counter from './components/Counter';


const LazyComponent = React.lazy(() => import('./components/LazyComponent'));
function App() {
  const [count, setCount] = useState(0);
  const [showLazy, setShowLazy] = useState(false);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []); 
  return (
    <div className=''>
      <h1>React performance Optimization</h1>
      <Counter count={count} onIncrement={increment}/>
      <ExpensiceCalculation number={count || 1} />
      <Button onClick ={() => setShowLazy((prev)=> !prev)}>
      Toggle Lazy Component 
      </Button>
      {showLazy && (
        <Suspense fallback={<div>Loading...</div>}>
          <LazyComponent/>
          </Suspense>
      )}
    </div>
  
  );
}

export default App;