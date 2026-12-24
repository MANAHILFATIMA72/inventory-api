// Stock calculation, kept separate from the routes so it can be tested on its own.
function isNonNegativeInteger(value) {
  return Number.isInteger(value) && value >= 0;
}

function calculateRemaining(quantity, sold) {
  if (!isNonNegativeInteger(quantity) || !isNonNegativeInteger(sold)) {
    throw new RangeError('quantity and sold must be non-negative integers');
  }
  if (sold > quantity) {
    throw new RangeError('sold cannot exceed quantity');
  }
  return quantity - sold;
}

module.exports = { calculateRemaining };
