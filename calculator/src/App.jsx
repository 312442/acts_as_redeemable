import { useState, useEffect } from 'react'
import { evaluate, sqrt, sin, cos, tan, log, log10, exp, factorial, pi, e } from 'mathjs'
import './App.css'

function App() {
  const [display, setDisplay] = useState('0')
  const [expression, setExpression] = useState('')
  const [history, setHistory] = useState([])
  const [memory, setMemory] = useState(0)
  const [showHistory, setShowHistory] = useState(false)
  const [isScientific, setIsScientific] = useState(false)
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  useEffect(() => {
    const handleKeyPress = (e) => {
      const key = e.key
      
      if (/[0-9]/.test(key)) {
        handleNumber(key)
      } else if (['+', '-', '*', '/', '%', '(', ')'].includes(key)) {
        handleOperator(key === '*' ? '×' : key === '/' ? '÷' : key)
      } else if (key === 'Enter' || key === '=') {
        e.preventDefault()
        handleEquals()
      } else if (key === 'Escape' || key === 'c' || key === 'C') {
        handleClear()
      } else if (key === 'Backspace') {
        handleBackspace()
      } else if (key === '.') {
        handleDecimal()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [display, expression])

  const handleNumber = (num) => {
    if (display === '0' || display === 'Error') {
      setDisplay(num)
      setExpression(num)
    } else {
      setDisplay(display + num)
      setExpression(expression + num)
    }
  }

  const handleOperator = (op) => {
    if (display === 'Error') return
    
    const mathOp = op === '×' ? '*' : op === '÷' ? '/' : op
    setDisplay(display + ' ' + op + ' ')
    setExpression(expression + mathOp)
  }

  const handleDecimal = () => {
    if (display === 'Error') return
    
    const parts = display.split(/[\+\-×÷]/)
    const lastPart = parts[parts.length - 1]
    
    if (!lastPart.includes('.')) {
      setDisplay(display + '.')
      setExpression(expression + '.')
    }
  }

  const handleEquals = () => {
    if (display === 'Error' || !expression) return
    
    try {
      const result = evaluate(expression)
      const resultStr = Number.isFinite(result) ? String(result) : 'Error'
      
      setHistory([...history, { expression: display, result: resultStr }])
      setDisplay(resultStr)
      setExpression(resultStr)
    } catch (error) {
      setDisplay('Error')
      setExpression('')
    }
  }

  const handleClear = () => {
    setDisplay('0')
    setExpression('')
  }

  const handleBackspace = () => {
    if (display === 'Error' || display === '0') return
    
    const newDisplay = display.slice(0, -1) || '0'
    const newExpression = expression.slice(0, -1) || ''
    
    setDisplay(newDisplay)
    setExpression(newExpression)
  }

  const handleScientific = (func) => {
    if (display === 'Error') return
    
    try {
      let result
      const currentValue = expression ? evaluate(expression) : 0
      
      switch (func) {
        case 'sin':
          result = sin(currentValue)
          break
        case 'cos':
          result = cos(currentValue)
          break
        case 'tan':
          result = tan(currentValue)
          break
        case 'log':
          result = log10(currentValue)
          break
        case 'ln':
          result = log(currentValue)
          break
        case 'sqrt':
          result = sqrt(currentValue)
          break
        case 'square':
          result = currentValue * currentValue
          break
        case 'exp':
          result = exp(currentValue)
          break
        case 'factorial':
          result = factorial(Math.floor(currentValue))
          break
        case 'pi':
          result = pi
          break
        case 'e':
          result = e
          break
        case 'power':
          setDisplay(display + '^')
          setExpression(expression + '^')
          return
        case 'inverse':
          result = 1 / currentValue
          break
        default:
          return
      }
      
      const resultStr = Number.isFinite(result) ? String(result) : 'Error'
      setDisplay(resultStr)
      setExpression(resultStr)
    } catch (error) {
      setDisplay('Error')
      setExpression('')
    }
  }

  const handleMemory = (action) => {
    if (display === 'Error') return
    
    try {
      const currentValue = expression ? evaluate(expression) : 0
      
      switch (action) {
        case 'MC':
          setMemory(0)
          break
        case 'MR':
          setDisplay(String(memory))
          setExpression(String(memory))
          break
        case 'M+':
          setMemory(memory + currentValue)
          break
        case 'M-':
          setMemory(memory - currentValue)
          break
      }
    } catch (error) {
      setDisplay('Error')
      setExpression('')
    }
  }

  const clearHistory = () => {
    setHistory([])
  }

  const useHistoryItem = (item) => {
    setDisplay(item.result)
    setExpression(item.result)
    setShowHistory(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Advanced Calculator</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setIsScientific(!isScientific)}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
            >
              {isScientific ? 'Basic' : 'Scientific'}
            </button>
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors"
            >
              History
            </button>
            <button
              onClick={() => setIsDark(!isDark)}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
            >
              {isDark ? '☀️' : '🌙'}
            </button>
          </div>
        </div>

        <div className="flex gap-4">
          {/* Calculator */}
          <div className="flex-1 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6">
            {/* Display */}
            <div className="bg-gray-100 dark:bg-gray-700 rounded-xl p-6 mb-6">
              <div className="text-right">
                <div className="text-4xl font-bold text-gray-800 dark:text-white break-all min-h-[3rem]">
                  {display}
                </div>
                {memory !== 0 && (
                  <div className="text-sm text-blue-500 mt-2">M: {memory}</div>
                )}
              </div>
            </div>

            {/* Memory Buttons */}
            <div className="grid grid-cols-4 gap-2 mb-4">
              <button
                onClick={() => handleMemory('MC')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                MC
              </button>
              <button
                onClick={() => handleMemory('MR')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                MR
              </button>
              <button
                onClick={() => handleMemory('M+')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                M+
              </button>
              <button
                onClick={() => handleMemory('M-')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                M-
              </button>
            </div>

            {/* Scientific Functions */}
            {isScientific && (
              <div className="grid grid-cols-5 gap-2 mb-4">
                <button
                  onClick={() => handleScientific('sin')}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  sin
                </button>
                <button
                  onClick={() => handleScientific('cos')}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  cos
                </button>
                <button
                  onClick={() => handleScientific('tan')}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  tan
                </button>
                <button
                  onClick={() => handleScientific('log')}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  log
                </button>
                <button
                  onClick={() => handleScientific('ln')}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  ln
                </button>
                <button
                  onClick={() => handleScientific('sqrt')}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  √
                </button>
                <button
                  onClick={() => handleScientific('square')}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  x²
                </button>
                <button
                  onClick={() => handleScientific('power')}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  x^y
                </button>
                <button
                  onClick={() => handleScientific('factorial')}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  n!
                </button>
                <button
                  onClick={() => handleScientific('inverse')}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  1/x
                </button>
                <button
                  onClick={() => handleScientific('pi')}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  π
                </button>
                <button
                  onClick={() => handleScientific('e')}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  e
                </button>
                <button
                  onClick={() => handleScientific('exp')}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  exp
                </button>
                <button
                  onClick={() => handleOperator('(')}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  (
                </button>
                <button
                  onClick={() => handleOperator(')')}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  )
                </button>
              </div>
            )}

            {/* Main Buttons */}
            <div className="grid grid-cols-4 gap-3">
              <button
                onClick={handleClear}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                C
              </button>
              <button
                onClick={handleBackspace}
                className="bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 text-gray-800 dark:text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                ⌫
              </button>
              <button
                onClick={() => handleOperator('%')}
                className="bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 text-gray-800 dark:text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                %
              </button>
              <button
                onClick={() => handleOperator('÷')}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                ÷
              </button>

              <button
                onClick={() => handleNumber('7')}
                className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                7
              </button>
              <button
                onClick={() => handleNumber('8')}
                className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                8
              </button>
              <button
                onClick={() => handleNumber('9')}
                className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                9
              </button>
              <button
                onClick={() => handleOperator('×')}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                ×
              </button>

              <button
                onClick={() => handleNumber('4')}
                className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                4
              </button>
              <button
                onClick={() => handleNumber('5')}
                className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                5
              </button>
              <button
                onClick={() => handleNumber('6')}
                className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                6
              </button>
              <button
                onClick={() => handleOperator('-')}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                -
              </button>

              <button
                onClick={() => handleNumber('1')}
                className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                1
              </button>
              <button
                onClick={() => handleNumber('2')}
                className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                2
              </button>
              <button
                onClick={() => handleNumber('3')}
                className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                3
              </button>
              <button
                onClick={() => handleOperator('+')}
                className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                +
              </button>

              <button
                onClick={() => handleNumber('0')}
                className="col-span-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                0
              </button>
              <button
                onClick={handleDecimal}
                className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                .
              </button>
              <button
                onClick={handleEquals}
                className="bg-green-500 hover:bg-green-600 text-white font-semibold py-4 rounded-lg transition-colors text-lg"
              >
                =
              </button>
            </div>

            {/* Keyboard Shortcuts Info */}
            <div className="mt-4 text-xs text-gray-500 dark:text-gray-400 text-center">
              Keyboard: Numbers, +, -, *, /, %, (, ), Enter/=, Esc/C (clear), Backspace
            </div>
          </div>

          {/* History Panel */}
          {showHistory && (
            <div className="w-80 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">History</h2>
                <button
                  onClick={clearHistory}
                  className="text-sm px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded transition-colors"
                >
                  Clear
                </button>
              </div>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {history.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-center py-8">No history yet</p>
                ) : (
                  history.slice().reverse().map((item, index) => (
                    <div
                      key={index}
                      onClick={() => useHistoryItem(item)}
                      className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    >
                      <div className="text-sm text-gray-600 dark:text-gray-300">{item.expression}</div>
                      <div className="text-lg font-bold text-gray-800 dark:text-white">= {item.result}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
