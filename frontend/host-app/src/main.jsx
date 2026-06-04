import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store/store'
import App from './App'
import './index.css'

// Rehydrate auth state from localStorage on page refresh
import { setCredentials } from './store/authSlice'
try {
  const token = localStorage.getItem('token')
  const user = localStorage.getItem('user')
  if (token && user) {
    store.dispatch(setCredentials({ token, ...JSON.parse(user) }))
  }
} catch {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
)