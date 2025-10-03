import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App/App.jsx'
import { Provider } from 'react-redux'
import store from './Components/Store/Store.jsx'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <StrictMode>
      <App/>
    </StrictMode>
  </Provider>
)
