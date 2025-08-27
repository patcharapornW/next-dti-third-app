"use client"

import React, { useState } from 'react'

export default function MoneyShare() {
  const [money, setMoney] = useState("")
  const [person, setPerson] = useState("")
  const [moneyShare, setMoneyShare] = useState("0.00")

  const handleInputPerson = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPerson(e.target.value)
  }

  const handleClickResetUIValue = () => {
    setMoney("")
    setPerson("")
    setMoneyShare("0.00")
  }

  const handleClickCalculateMoneyShare = () => {
    const moneyValue = parseFloat(money)
    const personValue = parseInt(person)

    if (isNaN(moneyValue) || moneyValue <= 0) {
      alert("ตรวจสอบจำนวนเงิน ต้องมากกว่า 0")
      return
    }

    if (isNaN(personValue) || personValue <= 0) {
      alert("ตรวจสอบจำนวนคน ต้องมากกว่า 0")
      return
    }

    const result = moneyValue / personValue
    setMoneyShare(result.toFixed(2))
  }

  return (
    <div>
      <h3 className='font-bold text-xl text-gray-800 mt-8 mb-4'>
        จำนวนเงิน :
      </h3>
      <input
        type="number"
        id='amount'
        min={0}
        placeholder='ป้อนจำนวนเงิน'
        className='border w-full border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-800 rounded'
        value={money}
        onChange={(e) => setMoney(e.target.value)}
      />

      <h3 className='font-bold text-xl text-gray-800 mt-8 mb-4'>
        จำนวนคน :
      </h3>
      <input
        type="number"
        id='person'
        min={0}
        placeholder='ป้อนจำนวนคน'
        className='border w-full border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-800 rounded'
        value={person}
        onChange={handleInputPerson}
      />

      <button
        onClick={handleClickCalculateMoneyShare}
        className='w-full mt-4 bg-blue-800 text-2xl text-white p-2 rounded'
      >
        คำนวณ
      </button>

      <button
        onClick={handleClickResetUIValue}
        className='w-full mt-4 bg-red-800 text-2xl text-white p-2 rounded'
      >
        ล้างข้อมูล
      </button>

      <div className='mt-8 text-center'>
        <h3 className='font-bold text-xl text-gray-800'>
          หารกันคนละ{" "}
          <span className='text-red-800 text-5xl'>
            {moneyShare}
          </span>{" "}
          บาท
        </h3>
      </div>
    </div>
  )
}
