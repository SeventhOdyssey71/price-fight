import { BrowserRouter, Routes, Route } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TokenSearchPage } from '@/pages/TokenSearchPage'
import { ScreenerPage } from '@/pages/ScreenerPage'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TokenSearchPage />} />
          <Route path="/token/:pairAddress" element={<ScreenerPage />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}
