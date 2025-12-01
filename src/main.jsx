import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {BrowserRouter, Route, Routes} from "react-router";
import LoginPage from "./page/LoginPage.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <BrowserRouter>
          <Routes>
              <Route path={"/login"} element={<LoginPage/>}/>
          </Routes>
      </BrowserRouter>
  </StrictMode>
)
