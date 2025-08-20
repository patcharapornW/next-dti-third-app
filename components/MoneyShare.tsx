import React from 'react'

export default function MoneyShare() {
  return (
    <div>
        <h3 className='font-bold text-xl text-gray-800 mt-8 mb-4'>
        จำนวนเงิน : 
        </h3>
        <input type="number" id='amount' min={0} placeholder='ป้อนจำนวนเงิน'
             className='border w-full border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-800 rounded' />
        <h3 className='font-bold text-xl text-gray-800 mt-8 mb-4'>
        จำนวนคน : 
        </h3>
        <input type="number" id='person' min={0} placeholder='ป้อนจำนวนคน'
             className='border w-full border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-800 rounded' />
        <button className='w-full mt-4 bg-blue-800 text-2xl text-white p-2 rounded'>
            คำนวณ
        </button>
        <button className='w-full mt-4 bg-red-800 text-2xl text-white p-2 rounded'>
            ล้างข้อมูล
        </button>
        <div className='mt-8 text-center'>
            <h3 className='font-bold text-xl text-gray-800'>
                หารกันคนละ
                <span className='text-red-800 text-5xl'>
                    0.00
                </span>
                บาท
            </h3>
        </div>
    </div>
  )
}
