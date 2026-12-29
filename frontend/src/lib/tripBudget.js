export const roomRates = { budget: 1600, standard: 3000, premium: 5500 };
export const defaultBudget = {
  travellers: 4, days: 3, rooms: 2, roomRate: roomRates.standard,
  transport: 750, food: 600, boat: 1600, extras: 1200,
};

export function calculateTripBudget(input) {
  const { travellers, days, rooms, roomRate, transport, food, boat, extras } = input;
  const accommodation = (days - 1) * rooms * roomRate;
  const meals = days * travellers * food;
  const localTravel = days * transport;
  const total = accommodation + meals + localTravel + boat + extras;
  return { accommodation, meals, localTravel, total, perPerson: total / travellers };
}
