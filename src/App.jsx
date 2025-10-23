import React, { useState } from 'react'
import ThemeButton from './components/ThemeButton'
import './App.css'

const App = () => {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const handleNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num))
      setWaitingForOperand(false)
    } else {
      setDisplay(display === '0' ? String(num) : display + num)
    }
  }

  const handleDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.')
      setWaitingForOperand(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }

  const handleOperation = (nextOperation) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      const newValue = performOperation(currentValue, inputValue, operation)
      setDisplay(String(newValue))
      setPreviousValue(newValue)
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
  }

  const performOperation = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue
      case '-':
        return firstValue - secondValue
      case '×':
        return firstValue * secondValue
      case '÷':
        return secondValue !== 0 ? firstValue / secondValue : 0
      default:
        return secondValue
    }
  }

  const handleEquals = () => {
    const inputValue = parseFloat(display)

    if (previousValue !== null && operation) {
      const newValue = performOperation(previousValue, inputValue, operation)
      setDisplay(String(newValue))
      setPreviousValue(null)
      setOperation(null)
      setWaitingForOperand(true)
    }
  }

  const handleClear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  const handlePercent = () => {
    const value = parseFloat(display)
    setDisplay(String(value / 100))
  }

  const handleToggleSign = () => {
    const value = parseFloat(display)
    setDisplay(String(value * -1))
  }

  const handleSquareRoot = () => {
    const value = parseFloat(display)
    if (value >= 0) {
      setDisplay(String(Math.sqrt(value)))
    } else {
      setDisplay('Error')
    }
  }

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1))
    } else {
      setDisplay('0')
    }
  }

  return (
    <div className="app-container bg-gradient-to-br from-blue-50 to-blue-100 min-h-[100dvh] flex items-center justify-center p-0 md:p-4 max-h-[100dvh] overflow-hidden">
      <div className="calculator-container w-full md:max-w-md bg-[#0D1117] rounded-none h-screen md:h-fit md:rounded-3xl shadow-2xl overflow-hidden">
        <div className="calculator-screen w-full h-[calc(100vh-550px)] md:h-48 bg-[#0D1117] flex items-end justify-end p-8">
          <div className="text-white text-6xl md:text-7xl font-light break-all text-right">
            {display}
          </div>
        </div>

        <div className="input-container bg-[#1A1F2B] w-full p-4 h-[550px] md:h-auto">
          <div className="grid grid-cols-4 gap-3">
            <ThemeButton value="AC" buttonColor="bg-[#A5A5A5]" textColor="text-black" handleClick={handleClear} />
            <ThemeButton value="√" buttonColor="bg-[#A5A5A5]" textColor="text-black" handleClick={handleSquareRoot} />
            <ThemeButton value="%" buttonColor="bg-[#A5A5A5]" textColor="text-black" handleClick={handlePercent} />
            <ThemeButton value="÷" buttonColor="bg-[#7C7C7C]" textColor="text-white" handleClick={() => handleOperation('÷')} />

            <ThemeButton value="7" buttonColor="bg-[#2D3A5A]" textColor="text-white" handleClick={() => handleNumber(7)} />
            <ThemeButton value="8" buttonColor="bg-[#2D3A5A]" textColor="text-white" handleClick={() => handleNumber(8)} />
            <ThemeButton value="9" buttonColor="bg-[#2D3A5A]" textColor="text-white" handleClick={() => handleNumber(9)} />
            <ThemeButton value="×" buttonColor="bg-[#7C7C7C]" textColor="text-white" handleClick={() => handleOperation('×')} />

            <ThemeButton value="4" buttonColor="bg-[#2D3A5A]" textColor="text-white" handleClick={() => handleNumber(4)} />
            <ThemeButton value="5" buttonColor="bg-[#2D3A5A]" textColor="text-white" handleClick={() => handleNumber(5)} />
            <ThemeButton value="6" buttonColor="bg-[#2D3A5A]" textColor="text-white" handleClick={() => handleNumber(6)} />
            <ThemeButton value="−" buttonColor="bg-[#7C7C7C]" textColor="text-white" handleClick={() => handleOperation('-')} />

            <ThemeButton value="1" buttonColor="bg-[#2D3A5A]" textColor="text-white" handleClick={() => handleNumber(1)} />
            <ThemeButton value="2" buttonColor="bg-[#2D3A5A]" textColor="text-white" handleClick={() => handleNumber(2)} />
            <ThemeButton value="3" buttonColor="bg-[#2D3A5A]" textColor="text-white" handleClick={() => handleNumber(3)} />
            <ThemeButton value="+" buttonColor="bg-[#7C7C7C]" textColor="text-white" handleClick={() => handleOperation('+')} />

            <ThemeButton value="0" buttonColor="bg-[#2D3A5A]" textColor="text-white" handleClick={() => handleNumber(0)} />
            <ThemeButton value="." buttonColor="bg-[#2D3A5A]" textColor="text-white" handleClick={handleDecimal} />
            <ThemeButton value="⌫" buttonColor="bg-[#2D3A5A]" textColor="text-white" handleClick={handleBackspace} />
            <ThemeButton value="=" buttonColor="bg-[#FFB4D6]" textColor="text-black" handleClick={handleEquals} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App