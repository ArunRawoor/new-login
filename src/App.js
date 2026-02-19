import './App.css';
import LoginMERN from './Components/LoginMERN';
import FormMERN from './Components/FormMERN';
import FormDataMERN from './Components/FormDataMERN';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
function App() {
  return (
    <div>
            <Router>
        <Routes>
          <Route path="/" element={<LoginMERN />} />
          <Route path="/Register" element={<FormMERN />} />
          <Route path="/GetReg" element={<FormDataMERN />} />

        </Routes>
      </Router> 
    </div>
  );
}

export default App;
