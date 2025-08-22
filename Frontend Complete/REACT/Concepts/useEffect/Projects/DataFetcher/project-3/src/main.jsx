import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import DataFetcher from './DataFetcher'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DataFetcher />
  </StrictMode>,
)
