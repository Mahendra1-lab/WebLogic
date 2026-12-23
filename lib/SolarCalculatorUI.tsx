'use client';

import { useState } from 'react';

export default function SolarCalculatorUI() {
  const [bill, setBill] = useState('');
  const [area, setArea] = useState('');
  const [propertyType, setPropertyType] = useState('residential');
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const monthlyBill = parseFloat(bill);
    const rooftopArea = parseFloat(area);

    if (!monthlyBill || !rooftopArea) {
      alert('Please enter electricity bill and rooftop area');
      return;
    }

    // Simple estimation
    const capacityKW = Math.min(monthlyBill / 800, rooftopArea / 100);
    const costPerKW = propertyType === 'commercial' ? 55000 : 50000;
    const installationCost = capacityKW * costPerKW;
    const annualSavings = monthlyBill * 12 * 0.75;
    const paybackYears = installationCost / annualSavings;

    setResult({
      capacity: capacityKW.toFixed(1),
      cost: Math.round(installationCost).toLocaleString('en-IN'),
      savings: Math.round(annualSavings).toLocaleString('en-IN'),
      payback: paybackYears.toFixed(1),
    });
  };

  return (
    <div className='bg-white p-8 rounded-2xl shadow-xl border border-gray-100'>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Monthly Electricity Bill (₹)
          </label>
          <input
            type='number'
            value={bill}
            onChange={(e) => setBill(e.target.value)}
            placeholder='e.g. 5000'
            className='w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500'
          />
        </div>
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Available Rooftop Area (sq ft)
          </label>
          <input
            type='number'
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder='e.g. 500'
            className='w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500'
          />
        </div>
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            Property Type
          </label>
          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className='w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500'
          >
            <option value='residential'>Residential</option>
            <option value='commercial'>Commercial</option>
          </select>
        </div>
      </div>

      <button
        onClick={calculate}
        className='w-full mt-6 bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition'
      >
        Calculate My Savings
      </button>

      {result && (
        <div className='mt-8 bg-green-50 border border-green-200 rounded-xl p-6'>
          <h3 className='text-lg font-bold text-green-800 mb-4'>
            Your Solar Estimate (approximate)
          </h3>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
            <div className='bg-white p-4 rounded-lg text-center'>
              <div className='text-2xl font-bold text-green-600'>
                {result.capacity} kW
              </div>
              <div className='text-xs text-gray-500 mt-1'>System Capacity</div>
            </div>
            <div className='bg-white p-4 rounded-lg text-center'>
              <div className='text-2xl font-bold text-green-600'>
                ₹{result.cost}
              </div>
              <div className='text-xs text-gray-500 mt-1'>Estimated Cost</div>
            </div>
            <div className='bg-white p-4 rounded-lg text-center'>
              <div className='text-2xl font-bold text-green-600'>
                ₹{result.savings}
              </div>
              <div className='text-xs text-gray-500 mt-1'>Annual Savings</div>
            </div>
            <div className='bg-white p-4 rounded-lg text-center'>
              <div className='text-2xl font-bold text-green-600'>
                {result.payback} yrs
              </div>
              <div className='text-xs text-gray-500 mt-1'>Payback Period</div>
            </div>
          </div>
          <p className='text-xs text-gray-500 mt-4 text-center'>
            * These are approximate estimates. Actual values may vary based on
            location, sunlight, and system type.
          </p>
        </div>
      )}
    </div>
  );
}
