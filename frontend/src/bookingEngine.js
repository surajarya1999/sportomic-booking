// Saare courts ka physical unit mapping (6-Unit Grid System)
export const COURTS = {
  'T1_7v7': { id: 'T1_7v7', name: 'T1 (7v7)', type: '7v7', units: [1, 2, 3] },
  'T2_7v7': { id: 'T2_7v7', name: 'T2 (7v7)', type: '7v7', units: [4, 5, 6] },
  'T1_5v5': { id: 'T1_5v5', name: 'T1 (5v5)', type: '5v5', units: [1, 2] },
  'T2_5v5': { id: 'T2_5v5', name: 'T2 (5v5)', type: '5v5', units: [3, 4] },
  'T3_5v5': { id: 'T3_5v5', name: 'T3 (5v5)', type: '5v5', units: [5, 6] },
};

/**
 * Availability Engine
 * @param {Array} currentBookings - List of court IDs currently booked
 * @returns {Object} - Status of all courts ('available', 'booked', 'blocked')
 */
export const calculateAvailability = (currentBookings) => {
  const status = {
    T1_7v7: 'available',
    T2_7v7: 'available',
    T1_5v5: 'available',
    T2_5v5: 'available',
    T3_5v5: 'available',
  };

  // 1. Jo directly booked hain, unhe mark karo
  currentBookings.forEach(courtId => {
    if (status[courtId]) {
      status[courtId] = 'booked';
    }
  });

  // 2. Overlapping check karo aur cascade block karo
  Object.keys(COURTS).forEach(courtId => {
    if (status[courtId] === 'booked') return;

    const currentCourtUnits = COURTS[courtId].units;

    const isOverlapping = currentBookings.some(bookedId => {
      const bookedCourtUnits = COURTS[bookedId].units;
      return currentCourtUnits.some(unit => bookedCourtUnits.includes(unit));
    });

    if (isOverlapping) {
      status[courtId] = 'blocked';
    }
  });

  return status;
};