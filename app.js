const STORAGE_KEY = 'stmJournalTradesV1';
const SETTINGS_KEY = 'stmJournalSeedVersion';
const SEED_VERSION = '2026-05-24-v1';

const STARTER_TRADES = [
  {
    "id": "seed-1",
    "date": "2026-12-04",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 6:00 PM | Pip Size: 20",
    "createdAt": "2026-05-24T20:06:07.408689Z"
  },
  {
    "id": "seed-2",
    "date": "2026-12-01",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 8:00 PM | Pip Size: 4 | Original Date: december",
    "createdAt": "2026-05-24T20:06:07.408857Z"
  },
  {
    "id": "seed-3",
    "date": "2026-01-14",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 2:00 PM | Pip Size: 7",
    "createdAt": "2026-05-24T20:06:07.408891Z"
  },
  {
    "id": "seed-4",
    "date": "2026-01-23",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 3:00 PM | Pip Size: 14",
    "createdAt": "2026-05-24T20:06:07.408914Z"
  },
  {
    "id": "seed-5",
    "date": "2026-01-27",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 12:00 PM | Pip Size: 34",
    "createdAt": "2026-05-24T20:06:07.408936Z"
  },
  {
    "id": "seed-6",
    "date": "2026-02-16",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 11:00 AM | Pip Size: 4",
    "createdAt": "2026-05-24T20:06:07.408977Z"
  },
  {
    "id": "seed-7",
    "date": "2026-02-16",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 2:00 PM | Pip Size: 6",
    "createdAt": "2026-05-24T20:06:07.408998Z"
  },
  {
    "id": "seed-8",
    "date": "2026-02-18",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 5:00 PM | Pip Size: 11",
    "createdAt": "2026-05-24T20:06:07.409017Z"
  },
  {
    "id": "seed-9",
    "date": "2026-02-20",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 5:00 PM | Pip Size: 15",
    "createdAt": "2026-05-24T20:06:07.409034Z"
  },
  {
    "id": "seed-10",
    "date": "2026-02-24",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 2:00 PM | Pip Size: 7",
    "createdAt": "2026-05-24T20:06:07.409061Z"
  },
  {
    "id": "seed-11",
    "date": "2026-03-04",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 6:00 PM",
    "createdAt": "2026-05-24T20:06:07.409081Z"
  },
  {
    "id": "seed-12",
    "date": "2026-03-09",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 12:00 PM | Pip Size: 18",
    "createdAt": "2026-05-24T20:06:07.409100Z"
  },
  {
    "id": "seed-13",
    "date": "2026-03-12",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 3:00 PM | Pip Size: 20",
    "createdAt": "2026-05-24T20:06:07.409118Z"
  },
  {
    "id": "seed-14",
    "date": "2026-03-19",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 5:00 PM | Pip Size: 15",
    "createdAt": "2026-05-24T20:06:07.409138Z"
  },
  {
    "id": "seed-15",
    "date": "2026-03-26",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 6.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 9:00 AM | Pip Size: 13 | 3 trades came same day all A+ 6R",
    "createdAt": "2026-05-24T20:06:07.409157Z"
  },
  {
    "id": "seed-16",
    "date": "2026-03-27",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 9:00 AM | Pip Size: 16",
    "createdAt": "2026-05-24T20:06:07.409175Z"
  },
  {
    "id": "seed-17",
    "date": "2026-03-30",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 11:00 AM",
    "createdAt": "2026-05-24T20:06:07.409193Z"
  },
  {
    "id": "seed-18",
    "date": "2026-03-31",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 3:00 PM | Pip Size: 21 | 2L and 6P in March",
    "createdAt": "2026-05-24T20:06:07.409211Z"
  },
  {
    "id": "seed-19",
    "date": "2026-04-06",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 10:00 AM | Pip Size: 8",
    "createdAt": "2026-05-24T20:06:07.409229Z"
  },
  {
    "id": "seed-20",
    "date": "2026-04-07",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 1:00 PM | Pip Size: 10 | EURUSD 3 month 6L 13P | 68%WR",
    "createdAt": "2026-05-24T20:06:07.409254Z"
  },
  {
    "id": "seed-21",
    "date": "2026-04-09",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 11:00 AM | Pip Size: 20 | EURUSD 6 month 13L 16P | 0.55",
    "createdAt": "2026-05-24T20:06:07.409272Z"
  },
  {
    "id": "seed-22",
    "date": "2026-04-20",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 2:00 PM | Pip Size: 13",
    "createdAt": "2026-05-24T20:06:07.409290Z"
  },
  {
    "id": "seed-23",
    "date": "2026-04-21",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 7:00 PM | Pip Size: 9",
    "createdAt": "2026-05-24T20:06:07.409307Z"
  },
  {
    "id": "seed-24",
    "date": "2026-04-22",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 1:00 PM | Pip Size: 8",
    "createdAt": "2026-05-24T20:06:07.409324Z"
  },
  {
    "id": "seed-25",
    "date": "2026-04-23",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 8:00 PM | Pip Size: 11",
    "createdAt": "2026-05-24T20:06:07.409340Z"
  },
  {
    "id": "seed-26",
    "date": "2026-04-24",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 1:00 PM | 4L and 4P in April",
    "createdAt": "2026-05-24T20:06:07.409357Z"
  },
  {
    "id": "seed-27",
    "date": "2026-05-01",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 2:00 PM",
    "createdAt": "2026-05-24T20:06:07.409376Z"
  },
  {
    "id": "seed-28",
    "date": "2026-05-11",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 4:00 PM | Pip Size: 10",
    "createdAt": "2026-05-24T20:06:07.409393Z"
  },
  {
    "id": "seed-29",
    "date": "2026-05-14",
    "pair": "EURUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 11:00 AM | Pip Size: 8",
    "createdAt": "2026-05-24T20:06:07.409411Z"
  },
  {
    "id": "seed-30",
    "date": "2025-12-08",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 3:00 PM | Pip Size: 10",
    "createdAt": "2026-05-24T20:06:07.409436Z"
  },
  {
    "id": "seed-31",
    "date": "2026-12-04",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 6:00 PM",
    "createdAt": "2026-05-24T20:06:07.409453Z"
  },
  {
    "id": "seed-32",
    "date": "2026-12-10",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 6:00 PM",
    "createdAt": "2026-05-24T20:06:07.409471Z"
  },
  {
    "id": "seed-33",
    "date": "2026-12-17",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 8:00 PM",
    "createdAt": "2026-05-24T20:06:07.409487Z"
  },
  {
    "id": "seed-34",
    "date": "2026-12-19",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 2:00 PM",
    "createdAt": "2026-05-24T20:06:07.409519Z"
  },
  {
    "id": "seed-35",
    "date": "2026-01-06",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 6:00 PM",
    "createdAt": "2026-05-24T20:06:07.409536Z"
  },
  {
    "id": "seed-36",
    "date": "2026-01-07",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 6:00 PM",
    "createdAt": "2026-05-24T20:06:07.409553Z"
  },
  {
    "id": "seed-37",
    "date": "2026-01-09",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 10:00 AM",
    "createdAt": "2026-05-24T20:06:07.409570Z"
  },
  {
    "id": "seed-38",
    "date": "2026-01-23",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 3:00 PM",
    "createdAt": "2026-05-24T20:06:07.409586Z"
  },
  {
    "id": "seed-39",
    "date": "2026-02-05",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 2:00 PM",
    "createdAt": "2026-05-24T20:06:07.409603Z"
  },
  {
    "id": "seed-40",
    "date": "2026-02-20",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 1:00 PM",
    "createdAt": "2026-05-24T20:06:07.409644Z"
  },
  {
    "id": "seed-41",
    "date": "2026-02-25",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 7:00 PM | AUDUSD 3 month 4L 8P | 65%WR",
    "createdAt": "2026-05-24T20:06:07.409662Z"
  },
  {
    "id": "seed-42",
    "date": "2026-03-05",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 8:00 PM | Pip Size: 17 | AUDUSD 6 month 8L 18P | 0.7",
    "createdAt": "2026-05-24T20:06:07.409679Z"
  },
  {
    "id": "seed-43",
    "date": "2026-03-09",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 10:00 AM | Pip Size: 23",
    "createdAt": "2026-05-24T20:06:07.409695Z"
  },
  {
    "id": "seed-44",
    "date": "2026-03-09",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 1:00 PM | Pip Size: 13",
    "createdAt": "2026-05-24T20:06:07.409712Z"
  },
  {
    "id": "seed-45",
    "date": "2026-03-16",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 2:00 PM | Pip Size: 23",
    "createdAt": "2026-05-24T20:06:07.409729Z"
  },
  {
    "id": "seed-46",
    "date": "2026-03-17",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 1:00 PM | Pip Size: 10",
    "createdAt": "2026-05-24T20:06:07.409745Z"
  },
  {
    "id": "seed-47",
    "date": "2026-03-25",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 2:00 PM | Pip Size: 12",
    "createdAt": "2026-05-24T20:06:07.409760Z"
  },
  {
    "id": "seed-48",
    "date": "2026-03-26",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 9:00 AM | Pip Size: 18 | 5P and 2L =8R",
    "createdAt": "2026-05-24T20:06:07.409777Z"
  },
  {
    "id": "seed-49",
    "date": "2026-04-03",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 1.5,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 2:00 PM | Pip Size: 3",
    "createdAt": "2026-05-24T20:06:07.409804Z"
  },
  {
    "id": "seed-50",
    "date": "2026-04-07",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 1:00 PM | Pip Size: 7",
    "createdAt": "2026-05-24T20:06:07.409828Z"
  },
  {
    "id": "seed-51",
    "date": "2026-04-09",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 1:00 PM | Pip Size: 14",
    "createdAt": "2026-05-24T20:06:07.409845Z"
  },
  {
    "id": "seed-52",
    "date": "2026-04-15",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 6:00 PM | Pip Size: 26 | 4P = 7.5R",
    "createdAt": "2026-05-24T20:06:07.409862Z"
  },
  {
    "id": "seed-53",
    "date": "2026-05-04",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 10:00 AM | Pip Size: 16",
    "createdAt": "2026-05-24T20:06:07.409889Z"
  },
  {
    "id": "seed-54",
    "date": "2026-05-12",
    "pair": "AUDUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 8:00 PM | Pip Size: 5 | 1L and 1P =1R",
    "createdAt": "2026-05-24T20:06:07.409908Z"
  },
  {
    "id": "seed-55",
    "date": "2026-12-02",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 8:00 PM | Pip Size: 8",
    "createdAt": "2026-05-24T20:06:07.409926Z"
  },
  {
    "id": "seed-56",
    "date": "2026-12-11",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 11:00 AM | Pip Size: 23",
    "createdAt": "2026-05-24T20:06:07.409944Z"
  },
  {
    "id": "seed-57",
    "date": "2026-01-13",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 6:00 PM | Pip Size: 5",
    "createdAt": "2026-05-24T20:06:07.409962Z"
  },
  {
    "id": "seed-58",
    "date": "2026-01-16",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 7:00 PM | Pip Size: 10",
    "createdAt": "2026-05-24T20:06:07.409987Z"
  },
  {
    "id": "seed-59",
    "date": "2026-02-03",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 9:00 AM | Pip Size: 15",
    "createdAt": "2026-05-24T20:06:07.410004Z"
  },
  {
    "id": "seed-60",
    "date": "2026-02-04",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 5:00 PM | Pip Size: 10",
    "createdAt": "2026-05-24T20:06:07.410028Z"
  },
  {
    "id": "seed-61",
    "date": "2026-02-18",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 2:00 PM | Pip Size: 18",
    "createdAt": "2026-05-24T20:06:07.410046Z"
  },
  {
    "id": "seed-62",
    "date": "2026-02-20",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 6:00 PM | Pip Size: 13 | without 8 pip stops criteria",
    "createdAt": "2026-05-24T20:06:07.410064Z"
  },
  {
    "id": "seed-63",
    "date": "2026-02-25",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 7:00 PM | Pip Size: 12 | GBPUSD 3 month 3L 7P | 70%WR",
    "createdAt": "2026-05-24T20:06:07.410081Z"
  },
  {
    "id": "seed-64",
    "date": "2026-02-26",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 7:00 PM | Pip Size: 9 | GBPUSD 6 month 9L 17P | 0.65",
    "createdAt": "2026-05-24T20:06:07.410097Z"
  },
  {
    "id": "seed-65",
    "date": "2026-03-11",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 5:00 PM | Pip Size: 8",
    "createdAt": "2026-05-24T20:06:07.410114Z"
  },
  {
    "id": "seed-66",
    "date": "2026-03-12",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 5:00 PM | Pip Size: 13",
    "createdAt": "2026-05-24T20:06:07.410131Z"
  },
  {
    "id": "seed-67",
    "date": "2026-03-16",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 4:00 PM | Pip Size: 22",
    "createdAt": "2026-05-24T20:06:07.410146Z"
  },
  {
    "id": "seed-68",
    "date": "2026-03-24",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 9:00 AM | Pip Size: 24",
    "createdAt": "2026-05-24T20:06:07.410163Z"
  },
  {
    "id": "seed-69",
    "date": "2026-03-30",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 11:00 AM | Pip Size: 34 | 3P and 2L = 4R",
    "createdAt": "2026-05-24T20:06:07.410181Z"
  },
  {
    "id": "seed-70",
    "date": "2026-04-03",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 11:00 AM | Pip Size: 8",
    "createdAt": "2026-05-24T20:06:07.410204Z"
  },
  {
    "id": "seed-71",
    "date": "2026-04-06",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 10:00 AM | Pip Size: 8",
    "createdAt": "2026-05-24T20:06:07.410222Z"
  },
  {
    "id": "seed-72",
    "date": "2026-04-09",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 11:00 AM | Pip Size: 28",
    "createdAt": "2026-05-24T20:06:07.410238Z"
  },
  {
    "id": "seed-73",
    "date": "2026-04-10",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 10:00 AM | Pip Size: 22",
    "createdAt": "2026-05-24T20:06:07.410254Z"
  },
  {
    "id": "seed-74",
    "date": "2026-04-16",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 1:00 PM | Pip Size: 8",
    "createdAt": "2026-05-24T20:06:07.410270Z"
  },
  {
    "id": "seed-75",
    "date": "2026-04-23",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 7:00 PM | Pip Size: 8",
    "createdAt": "2026-05-24T20:06:07.410287Z"
  },
  {
    "id": "seed-76",
    "date": "2026-04-07",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 11:00 AM | Pip Size: 12 | 4L and 3P = 2R",
    "createdAt": "2026-05-24T20:06:07.410311Z"
  },
  {
    "id": "seed-77",
    "date": "2026-05-14",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 12:00 PM | Pip Size: 9 | this hit TP",
    "createdAt": "2026-05-24T20:06:07.410328Z"
  },
  {
    "id": "seed-78",
    "date": "2026-05-14",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 2:00 PM | Pip Size: 14 | then this executed",
    "createdAt": "2026-05-24T20:06:07.410386Z"
  },
  {
    "id": "seed-79",
    "date": "2026-05-14",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 6:00 PM | Pip Size: 23 | previous one BE so it executed",
    "createdAt": "2026-05-24T20:06:07.410398Z"
  },
  {
    "id": "seed-80",
    "date": "2026-05-18",
    "pair": "GBPUSD",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 2:00 PM | Pip Size: 8 | 4P = 8R",
    "createdAt": "2026-05-24T20:06:07.410414Z"
  },
  {
    "id": "seed-81",
    "date": "2026-12-05",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 3:00 PM | Pip Size: 6",
    "createdAt": "2026-05-24T20:06:07.410424Z"
  },
  {
    "id": "seed-82",
    "date": "2026-12-08",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 10:00 AM | Pip Size: 8",
    "createdAt": "2026-05-24T20:06:07.410434Z"
  },
  {
    "id": "seed-83",
    "date": "2026-12-09",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 11:00 AM | Pip Size: 5",
    "createdAt": "2026-05-24T20:06:07.410444Z"
  },
  {
    "id": "seed-84",
    "date": "2026-12-30",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 1:00 PM | Pip Size: 5",
    "createdAt": "2026-05-24T20:06:07.410453Z"
  },
  {
    "id": "seed-85",
    "date": "2026-01-07",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 9:00 PM | Pip Size: 12",
    "createdAt": "2026-05-24T20:06:07.410463Z"
  },
  {
    "id": "seed-86",
    "date": "2026-01-08",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 11:00 AM | Pip Size: 15",
    "createdAt": "2026-05-24T20:06:07.410472Z"
  },
  {
    "id": "seed-87",
    "date": "2026-01-16",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 12:00 PM | Pip Size: 9 | USDCHF 3 month 4L 7P | 63%WR",
    "createdAt": "2026-05-24T20:06:07.410482Z"
  },
  {
    "id": "seed-88",
    "date": "2026-01-23",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 5:00 PM | Pip Size: 13 | USDCHF 6 month 8L 13P | 0.62",
    "createdAt": "2026-05-24T20:06:07.410491Z"
  },
  {
    "id": "seed-89",
    "date": "2026-02-05",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 4:00 PM | Pip Size: 10",
    "createdAt": "2026-05-24T20:06:07.410501Z"
  },
  {
    "id": "seed-90",
    "date": "2026-02-18",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 5:00 PM | Pip Size: 8",
    "createdAt": "2026-05-24T20:06:07.410514Z"
  },
  {
    "id": "seed-91",
    "date": "2026-02-27",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 2:00 PM | Pip Size: 5",
    "createdAt": "2026-05-24T20:06:07.410524Z"
  },
  {
    "id": "seed-92",
    "date": "2026-03-05",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 8:00 PM | Pip Size: 9",
    "createdAt": "2026-05-24T20:06:07.410533Z"
  },
  {
    "id": "seed-93",
    "date": "2026-03-26",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 12:00 PM | Pip Size: 17",
    "createdAt": "2026-05-24T20:06:07.410547Z"
  },
  {
    "id": "seed-94",
    "date": "2026-03-26",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 8:00 PM | Pip Size: 18",
    "createdAt": "2026-05-24T20:06:07.410558Z"
  },
  {
    "id": "seed-95",
    "date": "2026-03-31",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 7:00 PM | Pip Size: 11",
    "createdAt": "2026-05-24T20:06:07.410567Z"
  },
  {
    "id": "seed-96",
    "date": "2026-04-02",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 8:00 PM | Pip Size: 16",
    "createdAt": "2026-05-24T20:06:07.410577Z"
  },
  {
    "id": "seed-97",
    "date": "2026-04-09",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 11:00 AM | Pip Size: 11",
    "createdAt": "2026-05-24T20:06:07.410586Z"
  },
  {
    "id": "seed-98",
    "date": "2026-04-16",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 1:00 PM | Pip Size: 11",
    "createdAt": "2026-05-24T20:06:07.410596Z"
  },
  {
    "id": "seed-99",
    "date": "2026-04-21",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "50, 100 and 200 Align",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 12:00 PM | Pip Size: 14",
    "createdAt": "2026-05-24T20:06:07.410605Z"
  },
  {
    "id": "seed-100",
    "date": "2026-05-18",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": -1.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 11:00 AM | Pip Size: 16",
    "createdAt": "2026-05-24T20:06:07.410622Z"
  },
  {
    "id": "seed-101",
    "date": "2026-05-19",
    "pair": "USDCHF",
    "session": "",
    "direction": "",
    "setup": "A+",
    "riskAmount": "",
    "entry": "",
    "stopLoss": "",
    "target": "",
    "rMultiple": 2.0,
    "mistakeTag": "",
    "screenshotLink": "",
    "notes": "Time: 1:00 PM | Pip Size: 5",
    "createdAt": "2026-05-24T20:06:07.410631Z"
  }
];

const dropdowns = {
  pairs: ['EURUSD', 'GBPUSD', 'AUDUSD', 'USDCHF', 'XAUUSD', 'NAS100', 'US30', 'GBPJPY', 'USDJPY', 'EURJPY', 'Other'],
  sessions: ['', 'Asia', 'London', 'New York', 'London + New York'],
  directions: ['', 'Buy', 'Sell'],
  setups: ['A+', '50, 100 and 200 Align', 'Sniper Entry', 'Breakout', 'Retest', 'Liquidity Sweep', 'Order Block', 'FVG', 'Trend Continuation', 'Reversal', 'News Trade', 'Custom Setup'],
  mistakes: ['', 'No Mistake', 'Early Entry', 'Late Entry', 'Overtrade', 'Moved SL', 'No Confirmation', 'News', 'Revenge Trade', 'Risk Too High', 'Other']
};

let trades = [];
let charts = {};

const $ = (id) => document.getElementById(id);
const moneyFields = ['riskAmount', 'entry', 'stopLoss', 'target'];

function todayISO(){
  return new Date().toISOString().slice(0,10);
}
function uid(){
  return crypto?.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
function toNumber(value){
  if(value === '' || value === null || value === undefined) return '';
  const n = Number(value);
  return Number.isFinite(n) ? n : '';
}
function fmtR(value){
  const n = Number(value || 0);
  const pretty = Number.isInteger(n) ? n.toString() : n.toFixed(2).replace(/\.00$/, '').replace(/0$/, '');
  return `${pretty}R`;
}
function fmtPct(value){
  return `${(Number(value || 0) * 100).toFixed(2)}%`;
}
function outcome(r){
  const n = Number(r);
  if(n > 0) return 'Win';
  if(n < 0) return 'Loss';
  return 'BE';
}
function monthKey(dateStr){
  return (dateStr || '').slice(0,7);
}
function labelMonth(key){
  if(!key) return '';
  const [y,m] = key.split('-').map(Number);
  const d = new Date(y, m - 1, 1);
  return d.toLocaleDateString(undefined, {month:'short', year:'numeric'});
}
function sortByDateAsc(data){
  return [...data].sort((a,b) => `${a.date || ''}${a.id}`.localeCompare(`${b.date || ''}${b.id}`));
}
function sortByDateDesc(data){
  return [...data].sort((a,b) => `${b.date || ''}${b.id}`.localeCompare(`${a.date || ''}${a.id}`));
}

function populateSelect(selectId, options, placeholder = null){
  const select = $(selectId);
  select.innerHTML = '';
  if(placeholder !== null){
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = placeholder;
    select.appendChild(opt);
  }
  options.forEach(value => {
    const opt = document.createElement('option');
    opt.value = value;
    opt.textContent = value || 'None';
    select.appendChild(opt);
  });
}

function initDropdowns(){
  populateSelect('pair', dropdowns.pairs, 'Select pair');
  populateSelect('session', dropdowns.sessions);
  populateSelect('direction', dropdowns.directions);
  populateSelect('setup', dropdowns.setups, 'Select setup');
  populateSelect('mistakeTag', dropdowns.mistakes);
  populateSelect('pairFilter', ['all', ...dropdowns.pairs], null);
  $('pairFilter').querySelector('option[value="all"]').textContent = 'All pairs';
}

function loadTrades(){
  const raw = localStorage.getItem(STORAGE_KEY);
  if(raw){
    try { trades = JSON.parse(raw) || []; }
    catch { trades = []; }
  } else {
    trades = STARTER_TRADES.map(t => ({...t}));
    saveTrades('Initial trades loaded from the Excel journal');
  }
}
function saveTrades(message = 'Saved'){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trades));
  localStorage.setItem(SETTINGS_KEY, SEED_VERSION);
  const now = new Date().toLocaleString();
  $('storageStatus').textContent = `${message} · ${now}`;
}

function collectForm(){
  return {
    id: $('tradeId').value || uid(),
    date: $('date').value,
    pair: $('pair').value,
    session: $('session').value,
    direction: $('direction').value,
    setup: $('setup').value,
    riskAmount: toNumber($('riskAmount').value),
    entry: toNumber($('entry').value),
    stopLoss: toNumber($('stopLoss').value),
    target: toNumber($('target').value),
    rMultiple: Number($('rMultiple').value),
    mistakeTag: $('mistakeTag').value,
    screenshotLink: $('screenshotLink').value.trim(),
    notes: $('notes').value.trim(),
    createdAt: new Date().toISOString()
  };
}
function fillForm(trade){
  $('tradeId').value = trade.id;
  $('date').value = trade.date || todayISO();
  $('pair').value = trade.pair || '';
  $('session').value = trade.session || '';
  $('direction').value = trade.direction || '';
  $('setup').value = trade.setup || '';
  moneyFields.forEach(id => $(id).value = trade[id] ?? '');
  $('rMultiple').value = trade.rMultiple ?? '';
  $('mistakeTag').value = trade.mistakeTag || '';
  $('screenshotLink').value = trade.screenshotLink || '';
  $('notes').value = trade.notes || '';
  $('formTitle').textContent = 'Edit Trade';
  $('saveTradeBtn').textContent = 'Update Trade';
  $('cancelEditBtn').hidden = false;
  document.querySelector('#add-trade').scrollIntoView({behavior:'smooth', block:'start'});
}
function resetForm(){
  $('tradeForm').reset();
  $('tradeId').value = '';
  $('date').value = todayISO();
  $('formTitle').textContent = 'Add New Trade';
  $('saveTradeBtn').textContent = 'Save Trade';
  $('cancelEditBtn').hidden = true;
}

function calculateStats(data = trades){
  const valid = data.filter(t => t.date && Number.isFinite(Number(t.rMultiple)));
  const wins = valid.filter(t => Number(t.rMultiple) > 0);
  const losses = valid.filter(t => Number(t.rMultiple) < 0);
  const be = valid.filter(t => Number(t.rMultiple) === 0);
  const net = valid.reduce((s,t) => s + Number(t.rMultiple), 0);
  const grossProfit = wins.reduce((s,t) => s + Number(t.rMultiple), 0);
  const grossLoss = Math.abs(losses.reduce((s,t) => s + Number(t.rMultiple), 0));
  const winRate = valid.length ? wins.length / valid.length : 0;
  const avg = valid.length ? net / valid.length : 0;
  const best = valid.length ? Math.max(...valid.map(t => Number(t.rMultiple))) : 0;
  const worst = valid.length ? Math.min(...valid.map(t => Number(t.rMultiple))) : 0;
  let cumulative = 0, peak = 0, maxDD = 0;
  sortByDateAsc(valid).forEach(t => {
    cumulative += Number(t.rMultiple);
    peak = Math.max(peak, cumulative);
    maxDD = Math.max(maxDD, peak - cumulative);
  });
  const currentMonth = new Date().toISOString().slice(0,7);
  const currentMonthR = valid.filter(t => monthKey(t.date) === currentMonth).reduce((s,t) => s + Number(t.rMultiple), 0);
  return {valid,wins,losses,be,net,grossProfit,grossLoss,winRate,avg,best,worst,maxDD,currentMonthR, profitFactor: grossLoss ? grossProfit / grossLoss : (grossProfit ? Infinity : 0)};
}
function groupSum(data, keyFn){
  const map = new Map();
  data.forEach(t => {
    const key = keyFn(t) || 'Unknown';
    map.set(key, (map.get(key) || 0) + Number(t.rMultiple || 0));
  });
  return [...map.entries()].map(([key,value]) => ({key, value}));
}
function cumulativeSeries(data){
  let cumulative = 0;
  return sortByDateAsc(data).map((t, idx) => {
    cumulative += Number(t.rMultiple || 0);
    return {x: t.date || `Trade ${idx + 1}`, y: Number(cumulative.toFixed(2))};
  });
}

function renderKPIs(){
  const s = calculateStats();
  $('totalTrades').textContent = s.valid.length;
  $('tradeCountSub').textContent = `${s.be.length} breakeven trades`;
  $('netR').textContent = fmtR(s.net);
  $('netRSub').textContent = s.net >= 0 ? 'Profitable overall' : 'Negative overall';
  $('winRate').textContent = fmtPct(s.winRate);
  $('winLossSub').textContent = `${s.wins.length} W / ${s.losses.length} L`;
  $('profitFactor').textContent = s.profitFactor === Infinity ? '∞' : s.profitFactor.toFixed(2);
  $('avgR').textContent = fmtR(s.avg);
  $('maxDD').textContent = fmtR(-s.maxDD);
  $('currentMonthR').textContent = fmtR(s.currentMonthR);
  $('currentMonthLabel').textContent = labelMonth(new Date().toISOString().slice(0,7));
  $('bestWorst').textContent = `${fmtR(s.best)} / ${fmtR(s.worst)}`;
}

function chartColors(){
  return {
    green:'rgba(132,255,122,0.86)',
    greenSoft:'rgba(132,255,122,0.16)',
    cyan:'rgba(55,215,255,0.85)',
    cyanSoft:'rgba(55,215,255,0.16)',
    red:'rgba(255,91,120,0.84)',
    redSoft:'rgba(255,91,120,0.16)',
    amber:'rgba(255,209,102,0.84)',
    grid:'rgba(143,163,191,0.12)',
    text:'#c8d7ed'
  };
}
function makeChart(id, type, data, options){
  if(charts[id]) charts[id].destroy();
  charts[id] = new Chart($(id), {type, data, options});
}
function baseChartOptions(extra = {}){
  const c = chartColors();
  return {
    responsive:true,
    maintainAspectRatio:false,
    plugins:{legend:{labels:{color:c.text, usePointStyle:true}}, tooltip:{mode:'index', intersect:false}},
    scales:{
      x:{ticks:{color:c.text}, grid:{color:c.grid}},
      y:{ticks:{color:c.text}, grid:{color:c.grid}}
    },
    ...extra
  };
}
function renderCharts(){
  const s = calculateStats();
  const c = chartColors();
  const equity = cumulativeSeries(s.valid);
  makeChart('equityChart', 'line', {
    labels: equity.map(item => item.x),
    datasets:[{label:'Cumulative R', data:equity.map(item => item.y), borderColor:c.green, backgroundColor:c.greenSoft, tension:.35, pointRadius:2.5, fill:true}]
  }, baseChartOptions({plugins:{legend:{display:false}, tooltip:{mode:'index', intersect:false}}}));

  makeChart('resultChart', 'doughnut', {
    labels:['Wins','Losses','BE'],
    datasets:[{data:[s.wins.length, s.losses.length, s.be.length], backgroundColor:[c.green,c.red,c.amber], borderColor:'#0e1422', borderWidth:3}]
  }, {responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom', labels:{color:c.text, usePointStyle:true}}}});

  const monthly = groupSum(s.valid, t => monthKey(t.date)).sort((a,b) => a.key.localeCompare(b.key));
  makeChart('monthChart', 'bar', {
    labels: monthly.map(m => labelMonth(m.key)),
    datasets:[{label:'Monthly R', data:monthly.map(m => Number(m.value.toFixed(2))), backgroundColor:monthly.map(m => m.value >= 0 ? c.green : c.red), borderRadius:10}]
  }, baseChartOptions({plugins:{legend:{display:false}}}));

  const pairs = groupSum(s.valid, t => t.pair).sort((a,b) => b.value - a.value);
  makeChart('pairChart', 'bar', {
    labels: pairs.map(p => p.key),
    datasets:[{label:'Pair R', data:pairs.map(p => Number(p.value.toFixed(2))), backgroundColor:pairs.map(p => p.value >= 0 ? c.cyan : c.red), borderRadius:10}]
  }, baseChartOptions({indexAxis:'y', plugins:{legend:{display:false}}}));
}

function filteredTrades(){
  const search = $('searchInput').value.trim().toLowerCase();
  const pair = $('pairFilter').value;
  const result = $('resultFilter').value;
  return sortByDateDesc(trades).filter(t => {
    const haystack = `${t.date} ${t.pair} ${t.setup} ${t.session} ${t.direction} ${t.notes} ${t.mistakeTag}`.toLowerCase();
    const matchesSearch = !search || haystack.includes(search);
    const matchesPair = pair === 'all' || !pair || t.pair === pair;
    const o = outcome(t.rMultiple).toLowerCase();
    const matchesResult = result === 'all' || o === result || (result === 'be' && o === 'be');
    return matchesSearch && matchesPair && matchesResult;
  });
}
function renderTable(){
  const body = $('tradeTableBody');
  const data = filteredTrades();
  if(!data.length){
    body.innerHTML = `<tr><td colspan="10" class="muted-cell">No trades found. Add a trade or clear filters.</td></tr>`;
    return;
  }
  body.innerHTML = data.map((t, i) => {
    const r = Number(t.rMultiple || 0);
    const o = outcome(r);
    const cls = r > 0 ? 'r-pos' : r < 0 ? 'r-neg' : 'r-zero';
    const pill = o === 'Win' ? 'win' : o === 'Loss' ? 'loss' : 'be';
    const notes = (t.notes || '').length > 90 ? `${t.notes.slice(0,90)}…` : (t.notes || '—');
    return `<tr>
      <td>${data.length - i}</td>
      <td>${t.date || '—'}</td>
      <td><strong>${t.pair || '—'}</strong></td>
      <td>${t.setup || '—'}</td>
      <td>${t.session || '—'}</td>
      <td>${t.direction || '—'}</td>
      <td class="${cls}">${fmtR(r)}</td>
      <td><span class="pill ${pill}">${o}</span></td>
      <td class="muted-cell">${escapeHtml(notes)}</td>
      <td><div class="row-actions"><button class="icon-btn" onclick="editTrade('${t.id}')">Edit</button><button class="icon-btn" onclick="deleteTrade('${t.id}')">Delete</button></div></td>
    </tr>`;
  }).join('');
}
function escapeHtml(str){
  return String(str).replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
}
function renderAll(){
  renderKPIs();
  renderCharts();
  renderTable();
}

function editTrade(id){
  const trade = trades.find(t => t.id === id);
  if(trade) fillForm(trade);
}
function deleteTrade(id){
  if(!confirm('Delete this trade?')) return;
  trades = trades.filter(t => t.id !== id);
  saveTrades('Trade deleted');
  renderAll();
}
window.editTrade = editTrade;
window.deleteTrade = deleteTrade;

async function exportExcel(){
  if(!window.ExcelJS){
    alert('Excel export library is still loading. Try again in a few seconds.');
    return;
  }
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'STM Journal';
  workbook.created = new Date();
  workbook.modified = new Date();
  const dark = 'FF080D18', header = 'FF0F172A', teal = 'FF0E7490', green = 'FF84FF7A', cyan = 'FF37D7FF', red = 'FFFF5B78', white = 'FFFFFFFF', muted = 'FF9CA3AF', blue = 'FF172554';
  const border = {style:'thin', color:{argb:'FF26344F'}};
  const fill = (argb) => ({type:'pattern', pattern:'solid', fgColor:{argb}});
  const font = (color=white, bold=false, size=11) => ({color:{argb:color}, bold, size, name:'Inter'});

  const sorted = sortByDateAsc(trades).filter(t => t.date && Number.isFinite(Number(t.rMultiple)));
  const dashboard = workbook.addWorksheet('Dashboard', {views:[{showGridLines:false}]});
  const log = workbook.addWorksheet('Trade Log', {views:[{state:'frozen', ySplit:3, showGridLines:false}]});
  const summary = workbook.addWorksheet('Summary', {views:[{showGridLines:false}]});
  const inputs = workbook.addWorksheet('Inputs', {views:[{showGridLines:false}]});
  const how = workbook.addWorksheet('How to Use', {views:[{showGridLines:false}]});

  // Inputs
  inputs.columns = [{width:24},{width:24},{width:28},{width:24},{width:28}];
  inputs.addRow(['Pairs','Sessions','Directions','Setups','Mistake Tags']);
  const maxLen = Math.max(dropdowns.pairs.length, dropdowns.sessions.length, dropdowns.directions.length, dropdowns.setups.length, dropdowns.mistakes.length);
  for(let i=0;i<maxLen;i++) inputs.addRow([dropdowns.pairs[i]||'', dropdowns.sessions[i]||'', dropdowns.directions[i]||'', dropdowns.setups[i]||'', dropdowns.mistakes[i]||'']);
  inputs.getRow(1).eachCell(c => {c.fill=fill(teal); c.font=font(white,true); c.alignment={horizontal:'center'}; c.border={bottom:border};});

  // Trade Log
  log.mergeCells('A1:T1');
  log.getCell('A1').value = 'STM Journal — Premium Trading Journal';
  log.getCell('A1').fill = fill('FF020617');
  log.getCell('A1').font = font(white,true,18);
  log.getCell('A1').alignment = {vertical:'middle'};
  log.getRow(1).height = 30;
  log.mergeCells('A2:T2');
  log.getCell('A2').value = 'Enter trades in the input columns. Grey columns calculate automatically.';
  log.getCell('A2').fill = fill('FF020617');
  log.getCell('A2').font = font('FFB6C5DD',false,10);
  const headers = ['Date','Pair','Session','Direction','Setup','Risk Amount','Entry','Stop Loss','Target','R Multiple','Mistake Tag','Screenshot Link','Notes','Trade #','Outcome','Day','Month','Cumulative R','Peak R','Drawdown R'];
  log.addRow(headers);
  log.getRow(3).eachCell(c => {c.fill=fill(teal); c.font=font(white,true); c.alignment={horizontal:'center'}; c.border={top:border,bottom:border,left:border,right:border};});
  log.columns = [
    {width:14},{width:13},{width:16},{width:13},{width:24},{width:14},{width:12},{width:12},{width:12},{width:12},{width:18},{width:24},{width:42},{width:10},{width:12},{width:16},{width:14},{width:14},{width:12},{width:14}
  ];
  sorted.forEach((t, idx) => {
    const row = log.addRow([t.date, t.pair, t.session, t.direction, t.setup, t.riskAmount, t.entry, t.stopLoss, t.target, Number(t.rMultiple), t.mistakeTag, t.screenshotLink, t.notes, idx+1]);
    const rn = row.number;
    row.getCell(15).value = {formula:`IF(J${rn}>0,"Win",IF(J${rn}<0,"Loss","BE"))`};
    row.getCell(16).value = {formula:`TEXT(A${rn},"dddd")`};
    row.getCell(17).value = {formula:`TEXT(A${rn},"yyyy-mm")`};
    row.getCell(18).value = {formula:`SUM($J$4:J${rn})`};
    row.getCell(19).value = {formula:`MAX($R$4:R${rn})`};
    row.getCell(20).value = {formula:`R${rn}-S${rn}`};
  });
  for(let r=4;r<=Math.max(1000, sorted.length+30);r++){
    ['B','C','D','E','K'].forEach(col => {
      const cell = log.getCell(`${col}${r}`);
      let source = col === 'B' ? 'Inputs!$A$2:$A$12' : col === 'C' ? 'Inputs!$B$2:$B$6' : col === 'D' ? 'Inputs!$C$2:$C$4' : col === 'E' ? 'Inputs!$D$2:$D$13' : 'Inputs!$E$2:$E$12';
      cell.dataValidation = {type:'list', allowBlank:true, formulae:[source]};
    });
  }
  log.eachRow((row, rowNumber) => {
    if(rowNumber >= 4){
      row.eachCell((cell, colNumber) => {
        cell.border = {top:border,bottom:border,left:border,right:border};
        cell.font = font('FF0F172A',false,10);
        if([14,15,16,17,18,19,20].includes(colNumber)) cell.fill = fill('FFE5E7EB');
        else cell.fill = fill(rowNumber % 2 === 0 ? 'FFE0F2FE' : 'FFFFFFFF');
      });
      row.getCell(1).numFmt = 'yyyy-mm-dd';
      row.getCell(10).numFmt = '0.00';
      row.getCell(18).numFmt = '0.00';
      row.getCell(20).numFmt = '0.00';
    }
  });

  // Dashboard
  dashboard.columns = Array.from({length:12},()=>({width:16}));
  dashboard.mergeCells('A1:L2');
  dashboard.getCell('A1').value = 'STM Journal Dashboard';
  dashboard.getCell('A1').font = font(white,true,24);
  dashboard.getCell('A1').fill = fill('FF020617');
  dashboard.getCell('A1').alignment = {vertical:'middle'};
  const metrics = [
    ['Total Trades', {formula:`COUNTA('Trade Log'!A4:A1000)`}],
    ['Net R', {formula:`SUM('Trade Log'!J4:J1000)`}],
    ['Wins', {formula:`COUNTIF('Trade Log'!J4:J1000,">0")`}],
    ['Losses', {formula:`COUNTIF('Trade Log'!J4:J1000,"<0")`}],
    ['Breakeven', {formula:`COUNTIF('Trade Log'!J4:J1000,"=0")`}],
    ['Win Rate', {formula:`IF(B5=0,0,B7/B5)`}],
    ['Profit Factor', {formula:`IF(ABS(SUMIF('Trade Log'!J4:J1000,"<0",'Trade Log'!J4:J1000))=0,"∞",SUMIF('Trade Log'!J4:J1000,">0",'Trade Log'!J4:J1000)/ABS(SUMIF('Trade Log'!J4:J1000,"<0",'Trade Log'!J4:J1000)))`}],
    ['Avg R / Trade', {formula:`IF(B5=0,0,AVERAGE('Trade Log'!J4:J1000))`}],
    ['Best Trade', {formula:`IF(B5=0,0,MAX('Trade Log'!J4:J1000))`}],
    ['Worst Trade', {formula:`IF(B5=0,0,MIN('Trade Log'!J4:J1000))`}],
    ['Max Drawdown', {formula:`MIN('Trade Log'!T4:T1000)`}],
    ['This Month R', {formula:`SUMIF('Trade Log'!Q4:Q1000,TEXT(TODAY(),"yyyy-mm"),'Trade Log'!J4:J1000)`}],
  ];
  let r = 4;
  metrics.forEach((m, i) => {
    const row = dashboard.getRow(r+i);
    row.getCell(1).value = m[0];
    row.getCell(2).value = m[1];
    row.getCell(1).fill = fill(header); row.getCell(2).fill = fill(i===1 ? 'FF064E3B' : header);
    row.getCell(1).font = font('FFB6C5DD',true); row.getCell(2).font = font(white,true,14);
    row.getCell(1).border = row.getCell(2).border = {top:border,bottom:border,left:border,right:border};
    row.getCell(2).numFmt = m[0].includes('Rate') ? '0.00%' : '0.00';
  });

  // Summary tables
  summary.columns = [{width:18},{width:14},{width:18},{width:14},{width:18},{width:14},{width:22},{width:14}];
  summary.addRow(['Monthly Summary','','Pair Summary','','Setup Summary','','Mistake Summary','']);
  summary.getRow(1).eachCell(c=>{c.fill=fill(header);c.font=font(white,true);});
  const monthly = groupSum(sorted, t=>monthKey(t.date)).sort((a,b)=>a.key.localeCompare(b.key));
  summary.getCell('A3').value='Month'; summary.getCell('B3').value='Net R';
  monthly.forEach((m,i)=>{summary.getCell(`A${4+i}`).value=m.key; summary.getCell(`B${4+i}`).value=Number(m.value.toFixed(2));});
  const pairs = groupSum(sorted, t=>t.pair).sort((a,b)=>b.value-a.value);
  summary.getCell('C3').value='Pair'; summary.getCell('D3').value='Net R';
  pairs.forEach((p,i)=>{summary.getCell(`C${4+i}`).value=p.key; summary.getCell(`D${4+i}`).value=Number(p.value.toFixed(2));});
  const setups = groupSum(sorted, t=>t.setup).sort((a,b)=>b.value-a.value);
  summary.getCell('E3').value='Setup'; summary.getCell('F3').value='Net R';
  setups.forEach((p,i)=>{summary.getCell(`E${4+i}`).value=p.key; summary.getCell(`F${4+i}`).value=Number(p.value.toFixed(2));});
  const mistakes = groupSum(sorted, t=>t.mistakeTag || 'No Mistake').sort((a,b)=>b.value-a.value);
  summary.getCell('G3').value='Mistake'; summary.getCell('H3').value='Net R';
  mistakes.forEach((p,i)=>{summary.getCell(`G${4+i}`).value=p.key; summary.getCell(`H${4+i}`).value=Number(p.value.toFixed(2));});
  summary.eachRow((row, rowNumber)=>{row.eachCell(cell=>{cell.border={top:border,bottom:border,left:border,right:border}; if(rowNumber===3){cell.fill=fill(teal); cell.font=font(white,true);} });});

  how.columns = [{width:30},{width:90}];
  how.addRow(['STM Journal','How to use']);
  how.addRow(['Step 1','Add one trade per row/page entry. Do not combine several trades into one row if you want accurate win rate.']);
  how.addRow(['Step 2','R Multiple drives the whole dashboard: -1 for loss, 0 for breakeven, 2 for 2R win, etc.']);
  how.addRow(['Step 3','Export anytime to download this Excel workbook.']);
  how.addRow(['Storage note','The website stores data in browser localStorage. Same browser = data stays. Different device/browser = needs JSON backup/import or a real database.']);
  how.getRow(1).eachCell(c=>{c.fill=fill(teal);c.font=font(white,true);});

  [dashboard, log, summary, inputs, how].forEach(ws => {
    ws.eachRow(row => row.eachCell(cell => { cell.alignment = {...cell.alignment, vertical:'middle', wrapText:true}; }));
  });
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `STM_Journal_${todayISO()}.xlsx`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}

function downloadJSON(){
  const blob = new Blob([JSON.stringify(trades, null, 2)], {type:'application/json'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `STM_Journal_Backup_${todayISO()}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
}
function importJSON(file){
  const reader = new FileReader();
  reader.onload = () => {
    try{
      const data = JSON.parse(reader.result);
      if(!Array.isArray(data)) throw new Error('Invalid backup');
      trades = data.map(t => ({...t, id:t.id || uid()}));
      saveTrades('JSON imported');
      renderAll();
    }catch(err){ alert('This JSON file is not a valid STM Journal backup.'); }
  };
  reader.readAsText(file);
}

function wireEvents(){
  $('tradeForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const item = collectForm();
    if(!item.date || !item.pair || !item.setup || !Number.isFinite(item.rMultiple)){
      alert('Date, Pair, Setup, and R Multiple are required.');
      return;
    }
    const existingIndex = trades.findIndex(t => t.id === item.id);
    if(existingIndex >= 0) trades[existingIndex] = item;
    else trades.push(item);
    saveTrades(existingIndex >= 0 ? 'Trade updated' : 'Trade added');
    resetForm();
    renderAll();
  });
  $('resetFormBtn').addEventListener('click', resetForm);
  $('cancelEditBtn').addEventListener('click', resetForm);
  $('quickAddBtn').addEventListener('click', () => document.querySelector('#add-trade').scrollIntoView({behavior:'smooth'}));
  $('searchInput').addEventListener('input', renderTable);
  $('pairFilter').addEventListener('change', renderTable);
  $('resultFilter').addEventListener('change', renderTable);
  $('downloadExcelBtn').addEventListener('click', exportExcel);
  $('downloadExcelTop').addEventListener('click', exportExcel);
  $('downloadJsonBtn').addEventListener('click', downloadJSON);
  $('importJsonInput').addEventListener('change', e => e.target.files[0] && importJSON(e.target.files[0]));
  $('clearAllBtn').addEventListener('click', () => {
    if(confirm('This will delete all STM Journal data from this browser. Continue?')){
      trades = [];
      saveTrades('All data cleared');
      renderAll();
      resetForm();
    }
  });
}

function init(){
  initDropdowns();
  resetForm();
  loadTrades();
  wireEvents();
  renderAll();
}
document.addEventListener('DOMContentLoaded', init);
