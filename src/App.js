import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import WelcomeScreen from './WelcomeScreen';
import LoginScreen from './LoginScreen';
import RegisterScreen from './RegisterScreen';
import CategoryScreen from './CategoryScreen';
import ClothListScreen from './ClothListScreen';
import FootwareScreen from './FootwareScreen';
import CartScreen from './CartScreen'; 
import '@fontsource/inter'; 
import AddressScreen from './AddressScreen';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/register" element={<RegisterScreen />} />
        <Route path="/category" element={<CategoryScreen />} />
        <Route path="/clothlist" element={<ClothListScreen />} />
        <Route path="/footware" element={<FootwareScreen />} /> 

        <Route path="/cart" element={<CartScreen />} /> 
        <Route path="/address" element={<AddressScreen />} />

      </Routes>
    </Router>
  );
}

export default App;
