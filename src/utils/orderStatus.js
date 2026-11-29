// Order status from time.
// An order moves through the steps below based on how long ago it was
// placed (its createdAt). Because the status is worked out from the time,
// the Orders list is correct even when the tracking screen was closed.
// Change the milliseconds here to make the demo faster or slower.
export const STEP_DURATIONS = [
  { status: 'Received', ms: 5000 },
  { status: 'Preparing', ms: 5000 },
  { status: 'On the way', ms: 5000 },
];
// After the last step the order is 'Delivered'.

// The status an order should have at time `now` (a number of milliseconds).
export function statusAt(order, now) {
  if (order.status === 'Cancelled') return 'Cancelled';

  let elapsed = now - new Date(order.createdAt).getTime();
  for (let i = 0; i < STEP_DURATIONS.length; i++) {
    if (elapsed < STEP_DURATIONS[i].ms) {
      return STEP_DURATIONS[i].status;
    }
    // This step is over, so take its time away and check the next one.
    elapsed = elapsed - STEP_DURATIONS[i].ms;
  }
  return 'Delivered';
}

// Milliseconds from `now` until the status changes again.
// Returns null when it will not change again (delivered or cancelled).
export function msUntilNextStatus(order, now) {
  if (order.status === 'Cancelled') return null;

  const elapsed = now - new Date(order.createdAt).getTime();
  let end = 0;
  for (let i = 0; i < STEP_DURATIONS.length; i++) {
    end = end + STEP_DURATIONS[i].ms;
    if (elapsed < end) {
      return end - elapsed;
    }
  }
  return null;
}
