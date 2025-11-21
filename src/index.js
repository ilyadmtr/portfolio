import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import {BrowserRouter} from "react-router-dom";
import './assets/fonts/Archivo/Archivo-Regular.ttf';
import './assets/fonts/Archivo/Archivo-Black.ttf';
import './assets/fonts/Space_Grotesk/SpaceGrotesk-Light.ttf';
import './assets/fonts/Space_Grotesk/SpaceGrotesk-Regular.ttf';
import './styles/fonts.css';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <BrowserRouter>
            <App/>
        </BrowserRouter>
    </React.StrictMode>
);
