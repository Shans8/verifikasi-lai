'use client'

import { useState, useEffect } from 'react'

interface DateInputProps {
  label: string
  value: string
  onChange: (value: string) => void
  required?: boolean
  placeholder?: string
}

export function DateInput({ label, value, onChange, required = false, placeholder }: DateInputProps) {
  const [inputValue, setInputValue] = useState('')
  const [error, setError] = useState('')

  // Convert DD/MM/YYYY to YYYY-MM-DD for input[type="date"]
  const toDateInputFormat = (ddmmyyyy: string): string => {
    if (!ddmmyyyy || !ddmmyyyy.includes('/')) return ''
    const [day, month, year] = ddmmyyyy.split('/')
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
  }

  // Convert YYYY-MM-DD to DD/MM/YYYY for storage
  const fromDateInputFormat = (yyyymmdd: string): string => {
    if (!yyyymmdd) return ''
    const [year, month, day] = yyyymmdd.split('-')
    return `${day}/${month}/${year}`
  }

  useEffect(() => {
    setInputValue(toDateInputFormat(value))
  }, [value])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    setInputValue(newValue)
    
    if (newValue) {
      const formattedValue = fromDateInputFormat(newValue)
      onChange(formattedValue)
      setError('')
    } else {
      onChange('')
    }
  }

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type="date"
        value={inputValue}
        onChange={handleChange}
        required={required}
        placeholder={placeholder}
        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  )
}

interface MoneyInputProps {
  label: string
  value: string
  onChange: (value: string) => void
  required?: boolean
  placeholder?: string
}

export function MoneyInput({ label, value, onChange, required = false, placeholder }: MoneyInputProps) {
  const [displayValue, setDisplayValue] = useState('')
  const [error, setError] = useState('')

  // Extract number from "IDR 1.234.567" format
  const extractNumber = (str: string): string => {
    return str.replace(/[^\d]/g, '')
  }

  // Format number to "IDR 1.234.567" format
  const formatToIDR = (num: string): string => {
    if (!num) return ''
    const number = parseInt(num)
    if (isNaN(number)) return ''
    return `IDR ${number.toLocaleString('id-ID')}`
  }

  useEffect(() => {
    const numOnly = extractNumber(value)
    setDisplayValue(numOnly)
  }, [value])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value
    const numOnly = extractNumber(input)
    
    setDisplayValue(numOnly)
    
    if (numOnly) {
      const formatted = formatToIDR(numOnly)
      onChange(formatted)
      setError('')
    } else {
      onChange('')
    }
  }

  const handleBlur = () => {
    if (displayValue) {
      const formatted = formatToIDR(displayValue)
      onChange(formatted)
    }
  }

  const formattedDisplay = displayValue ? parseInt(displayValue).toLocaleString('id-ID') : ''

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <span className="absolute left-3 top-2 text-gray-500 font-medium">IDR</span>
        <input
          type="text"
          value={formattedDisplay}
          onChange={handleChange}
          onBlur={handleBlur}
          required={required}
          placeholder={placeholder || '0'}
          className={`w-full pl-14 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none ${
            error ? 'border-red-500' : 'border-gray-300'
          }`}
        />
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      {displayValue && (
        <p className="text-xs text-gray-500 mt-1">
          {formatToIDR(displayValue)}
        </p>
      )}
    </div>
  )
}
