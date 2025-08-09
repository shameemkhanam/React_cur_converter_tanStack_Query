import { useState } from 'react'
import './App.css'
import { useQuery } from '@tanstack/react-query';
import { currencyConverter } from './API/api';

function App() {

  const[amount, setAmount] = useState(0);
  const[fromCurrency, setFromCurrency] = useState('USD');
  const[toCurrency, setToCurrency] =  useState('INR');

  const {data: convertedAmount, isLoading, error, refetch} = useQuery({
    queryKey: ['currency'],
    queryFn: () => currencyConverter(fromCurrency, toCurrency, amount),
    enabled: false
  });

  const handleConvertCurrency = () => {
    if(amount > 0){
      refetch();
    }
  }

  return (
    <>
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200 px-4">
        <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md space-y-6">
          <h1 className="text-3xl font-bold text-center text-indigo-700">Currency Converter</h1>
          <hr className="border-gray-300" />

          <div className="space-y-1">
            <label htmlFor="currency_amount" className="block text-sm font-medium text-gray-700">
              Amount
            </label>
            <input
              type="number"
              id="currency_amount"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter amount"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">From</label>
            <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
              {['USD', 'EUR', 'INR', 'GBP', 'AUD'].map((curele) => {
                return <option key={curele} value={curele}>{curele}</option>
              })}

            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">To</label>
            <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
              {['USD', 'EUR', 'INR', 'GBP', 'AUD'].map((curele) => {
                return <option key={curele} value={curele}>{curele}</option>
              })}

            </select>
          </div>

          <button disabled={isLoading || amount <= 0} onClick={handleConvertCurrency}
            className="w-full py-2 px-4 bg-indigo-600 disabled:bg-gray-500 text-white font-semibold rounded-lg hover:cursor-pointer hover:bg-indigo-700 transition duration-200"
          >
            {isLoading ? 'Converting' : 'Convert'}
          </button>

          <hr />
          {
            convertedAmount && (
              <div className='text-center text-2xl '>
                <h2>
                  {amount} {fromCurrency} = {convertedAmount.toFixed(2)} {toCurrency}
                </h2>
              </div>
            )
          }

          {
            error && <p>{error.message}</p>
          }
        </div>

      </section>
    </>
  )
}

export default App

//https://v6.exchangerate-api.com/v6/e114a5647583c4e9a1b61bd0/latest/USD
