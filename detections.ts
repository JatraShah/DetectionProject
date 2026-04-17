export type Detection = {
  id: number;
  object: string;
  timestamp: Date; // ISO via Date
  temperature: number; // °C
  humidity: number; // %
};

// Build dates: today (4-5), yesterday, day before yesterday — total 17
const now = new Date();
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const yesterday = new Date(today); yesterday.setDate(today.getDate() - 1);
const dayBefore = new Date(today); dayBefore.setDate(today.getDate() - 2);

const at = (base: Date, h: number, m: number) => {
  const d = new Date(base);
  d.setHours(h, m, 0, 0);
  return d;
};

export const detections: Detection[] = [
  // Day before yesterday — 6
  { id: 1, object: "person", timestamp: at(dayBefore, 8, 14), temperature: 22.1, humidity: 58 },
  { id: 2, object: "bottle", timestamp: at(dayBefore, 10, 32), temperature: 23.4, humidity: 55 },
  { id: 3, object: "plant", timestamp: at(dayBefore, 12, 5), temperature: 25.0, humidity: 52 },
  { id: 4, object: "person", timestamp: at(dayBefore, 14, 47), temperature: 26.8, humidity: 49 },
  { id: 5, object: "laptop", timestamp: at(dayBefore, 16, 20), temperature: 25.6, humidity: 51 },
  { id: 6, object: "cup", timestamp: at(dayBefore, 18, 55), temperature: 23.9, humidity: 56 },

  // Yesterday — 7
  { id: 7, object: "person", timestamp: at(yesterday, 7, 40), temperature: 21.5, humidity: 60 },
  { id: 8, object: "plant", timestamp: at(yesterday, 9, 18), temperature: 22.8, humidity: 58 },
  { id: 9, object: "bottle", timestamp: at(yesterday, 11, 2), temperature: 24.6, humidity: 54 },
  { id: 10, object: "chair", timestamp: at(yesterday, 13, 25), temperature: 27.2, humidity: 47 },
  { id: 11, object: "person", timestamp: at(yesterday, 15, 50), temperature: 28.1, humidity: 45 },
  { id: 12, object: "laptop", timestamp: at(yesterday, 17, 33), temperature: 26.4, humidity: 50 },
  { id: 13, object: "plant", timestamp: at(yesterday, 19, 10), temperature: 24.0, humidity: 55 },

  // Today — 4
  { id: 14, object: "person", timestamp: at(today, 8, 5), temperature: 22.3, humidity: 59 },
  { id: 15, object: "bottle", timestamp: at(today, 9, 47), temperature: 23.7, humidity: 56 },
  { id: 16, object: "plant", timestamp: at(today, 11, 22), temperature: 25.1, humidity: 53 },
  { id: 17, object: "cup", timestamp: at(today, 12, 58), temperature: 25.9, humidity: 51 },
];
