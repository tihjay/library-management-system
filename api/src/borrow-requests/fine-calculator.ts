export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  if (returnDate <= dueDate) {
    return 0;
  }

  const millisecondsLate =
    returnDate.getTime() - dueDate.getTime();

  const daysLate = Math.ceil(
    millisecondsLate / (1000 * 60 * 60 * 24),
  );

  return daysLate * ratePerDay;
}