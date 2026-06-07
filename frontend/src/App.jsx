import React, { useState } from 'react';
import { calculateAvailability, COURTS } from "./bookingEngine";

function App() {
  const [currentBookings, setCurrentBookings] = useState([]);
  const courtStatus = calculateAvailability(currentBookings);

  const handleCourtClick = (courtId) => {
    if (courtStatus[courtId] === 'blocked') {
      alert("Yeh court physically blocked hai kyunki isse overlap hone wala dusra court booked hai!");
      return;
    }

    if (currentBookings.includes(courtId)) {
      setCurrentBookings(currentBookings.filter(id => id !== courtId));
    } else {
      setCurrentBookings([...currentBookings, courtId]);
    }
  };

  const handleReset = () => {
    setCurrentBookings([]);
  };

  const runTestCase = (testType) => {
    if (testType === 'one_5v5') setCurrentBookings(['T1_5v5']);
    if (testType === 'one_7v7') setCurrentBookings(['T1_7v7']);
    if (testType === 'two_5v5') setCurrentBookings(['T1_5v5', 'T2_5v5']);
    if (testType === 'two_7v7') setCurrentBookings(['T1_7v7', 'T2_7v7']);
  };

  const getCourtStyles = (courtId) => {
    const status = courtStatus[courtId];
    const baseStyle = "border-2 rounded-xl p-6 flex flex-col justify-center items-center font-bold transition-all duration-300 cursor-pointer shadow-md select-none ";
    
    if (status === 'booked') {
      return baseStyle + "bg-blue-600 border-blue-800 text-white hover:bg-blue-700 shadow-blue-500/50";
    }
    if (status === 'blocked') {
      return baseStyle + "bg-red-950/40 border-red-900 text-red-400 opacity-50 cursor-not-allowed line-through";
    }
    return baseStyle + "bg-emerald-950/30 border-emerald-500 text-emerald-400 hover:bg-emerald-900/40 hover:scale-[1.02]";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      {/* Header */}
      <header className="max-w-6xl mx-auto mb-8 border-b border-slate-800 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Sportomic Arena Booking</h1>
          <p className="text-slate-400 mt-1 text-sm">Parent-Child Court Availability Engine Dashboard</p>
        </div>
        <button 
          onClick={handleReset}
          className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2 px-5 rounded-lg border border-slate-700 transition-all text-sm shadow-md"
        >
          Reset All Bookings
        </button>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Visual Map */}
        <div className="lg:col-span-2 bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
          <h2 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
            Interactive Ground Map Layout
          </h2>
          
          <div className="space-y-4 bg-slate-950 p-6 rounded-xl border border-slate-900">
            {/* 7v7 Row */}
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">7v7 Configurations (Large Courts)</p>
              <div className="grid grid-cols-2 gap-4">
                <div onClick={() => handleCourtClick('T1_7v7')} className={getCourtStyles('T1_7v7')}>
                  <span className="text-lg">{COURTS.T1_7v7.name}</span>
                  <span className="text-xs font-normal mt-1 opacity-80">Status: {courtStatus.T1_7v7.toUpperCase()}</span>
                </div>
                <div onClick={() => handleCourtClick('T2_7v7')} className={getCourtStyles('T2_7v7')}>
                  <span className="text-lg">{COURTS.T2_7v7.name}</span>
                  <span className="text-xs font-normal mt-1 opacity-80">Status: {courtStatus.T2_7v7.toUpperCase()}</span>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-dashed border-slate-800"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-slate-950 px-3 text-slate-600 font-medium">Shared Physical Space Overlap</span>
              </div>
            </div>

            {/* 5v5 Row */}
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">5v5 Configurations (Small Courts)</p>
              <div className="grid grid-cols-3 gap-4">
                <div onClick={() => handleCourtClick('T1_5v5')} className={getCourtStyles('T1_5v5')}>
                  <span className="text-base">{COURTS.T1_5v5.name}</span>
                  <span className="text-xs font-normal mt-1 opacity-80">Status: {courtStatus.T1_5v5.toUpperCase()}</span>
                </div>
                <div onClick={() => handleCourtClick('T2_5v5')} className={getCourtStyles('T2_5v5')}>
                  <span className="text-base">{COURTS.T2_5v5.name}</span>
                  <span className="text-xs font-normal mt-1 opacity-80">Status: {courtStatus.T2_5v5.toUpperCase()}</span>
                </div>
                <div onClick={() => handleCourtClick('T3_5v5')} className={getCourtStyles('T3_5v5')}>
                  <span className="text-base">{COURTS.T3_5v5.name}</span>
                  <span className="text-xs font-normal mt-1 opacity-80">Status: {courtStatus.T3_5v5.toUpperCase()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-6 mt-6 justify-center text-sm border-t border-slate-800/60 pt-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-emerald-950 border border-emerald-500 rounded"></div>
              <span className="text-slate-300 font-medium">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-600 rounded"></div>
              <span className="text-slate-300 font-medium">Booked</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-950/40 border border-red-900 rounded"></div>
              <span className="text-slate-300 font-medium">Blocked (Conflict)</span>
            </div>
          </div>
        </div>

        {/* Evaluation Panel */}
        <div className="space-y-6">
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
            <h3 className="text-lg font-bold text-slate-200 mb-4">Engine State Output</h3>
            <div className="space-y-2 text-sm">
              <div className="p-3 bg-slate-950 rounded-lg flex justify-between border border-slate-800">
                <span className="text-slate-400">Active Bookings:</span>
                <span className="font-mono text-blue-400 font-bold">{currentBookings.length > 0 ? currentBookings.join(', ') : 'None'}</span>
              </div>
            </div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-4 mb-2">Live Logs Map</h4>
            <div className="bg-slate-950 p-3 rounded-lg font-mono text-xs text-emerald-400 border border-slate-900">
              <pre className="white-space-pre-wrap">{JSON.stringify(courtStatus, null, 2)}</pre>
            </div>
          </div>

          {/* QUICK TEST CASES BUTTONS */}
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
            <h3 className="text-lg font-bold text-slate-200 mb-2">Evaluator Quick Test</h3>
            <p className="text-xs text-slate-400 mb-4">Simulate the company's test cases instantly:</p>
            
            <div className="grid grid-cols-1 gap-2">
              <button onClick={() => runTestCase('one_5v5')} className="text-left text-xs bg-slate-950 hover:bg-slate-800 p-3 rounded-lg border border-slate-800 hover:border-slate-700 transition-all">
                <strong className="text-emerald-400">Rule 1:</strong> One 5v5 Booked → 1x 7v7 Blocks
              </button>
              <button onClick={() => runTestCase('one_7v7')} className="text-left text-xs bg-slate-950 hover:bg-slate-800 p-3 rounded-lg border border-slate-800 hover:border-slate-700 transition-all">
                <strong className="text-emerald-400">Rule 2:</strong> One 7v7 Booked → 2x 5v5 Blocks
              </button>
              <button onClick={() => runTestCase('two_5v5')} className="text-left text-xs bg-slate-950 hover:bg-slate-800 p-3 rounded-lg border border-slate-800 hover:border-slate-700 transition-all">
                <strong className="text-emerald-400">Rule 3:</strong> Two 5v5 Booked → Both 7v7 Blocks
              </button>
              <button onClick={() => runTestCase('two_7v7')} className="text-left text-xs bg-slate-950 hover:bg-slate-800 p-3 rounded-lg border border-slate-800 hover:border-slate-700 transition-all">
                <strong className="text-emerald-400">Rule 4:</strong> Two 7v7 Booked → All 5v5 Blocks
              </button>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;