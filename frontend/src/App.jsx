import React, { useState } from 'react';
import CompteList from './components/CompteList';
import CompteForm from './components/CompteForm';

function App() {
  const [refresh, setRefresh] = useState(0);
  return (
    <div>
      <CompteForm onAdded={() => setRefresh(refresh + 1)} />
      <CompteList refresh={refresh} />
    </div>
  );
}

export default App;
