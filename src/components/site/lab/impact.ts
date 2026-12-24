export interface ImpactInput {
  volume: number;
  before: number;
  exceptions: number;
  review: number;
  rate: number;
  running: number;
}

export function impact(i: ImpactInput) {
  const manual = i.volume * (i.exceptions / 100);
  const hoursBefore = (i.volume * i.before) / 60;
  const hoursAfter = (manual * i.before + (i.volume - manual) * i.review) / 60;
  const costBefore = hoursBefore * i.rate;
  const costAfter = hoursAfter * i.rate + i.running;
  return { hoursBefore, hoursAfter, costBefore, costAfter, saving: costBefore - costAfter };
}
