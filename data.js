const DEFAULT_PROCESSES = [
  {
    "id": "01",
    "title": "Submission of documents to the Clearing Agent",
    "category": "Start",
    "targetHours": 2.0,
    "notes": "Documents submitted to clearing agent"
  },
  {
    "id": "02",
    "title": "Declaration captured by Clearing Agent",
    "category": "Process",
    "targetHours": 72.0,
    "notes": "ETC from the time CA receives the PA"
  },
  {
    "id": "03",
    "title": "Collection of BAE",
    "category": "Process",
    "targetHours": 24.0,
    "notes": "BAE collection"
  },
  {
    "id": "04",
    "title": "Customs duties paid by client",
    "category": "Client Payment",
    "targetHours": 24.0,
    "notes": "Editable target; no ETC shown on flowchart"
  },
  {
    "id": "05A",
    "title": "IM4",
    "category": "Route / Document Type",
    "targetHours": 0.0,
    "notes": "Branch or document type"
  },
  {
    "id": "05B",
    "title": "TR8/T1",
    "category": "Route / Document Type",
    "targetHours": 0.0,
    "notes": "Branch or document type"
  },
  {
    "id": "06",
    "title": "Bon de sortie generation",
    "category": "Process",
    "targetHours": 2.0,
    "notes": "ETC shown on flowchart"
  },
  {
    "id": "07",
    "title": "Seguce payment",
    "category": "Payment",
    "targetHours": 2.0,
    "notes": "Editable target; no ETC shown on flowchart"
  },
  {
    "id": "08",
    "title": "Documents stamping",
    "category": "Process",
    "targetHours": 1.0,
    "notes": "ETC shown on flowchart"
  },
  {
    "id": "09",
    "title": "Parking fees payment",
    "category": "Payment",
    "targetHours": 2.0,
    "notes": "ETC shown on flowchart"
  },
  {
    "id": "10",
    "title": "Scanning of the truck",
    "category": "Control",
    "targetHours": 24.0,
    "notes": "Result given after 24 hours"
  },
  {
    "id": "11A",
    "title": "Scan failed - Yes",
    "category": "Decision",
    "targetHours": 24.0,
    "notes": "Use when scan failed and truck needs follow-up"
  },
  {
    "id": "11B",
    "title": "Scan failed - No",
    "category": "Decision",
    "targetHours": 0.0,
    "notes": "Use when scan is clear"
  },
  {
    "id": "12",
    "title": "Collection of the seals",
    "category": "Process",
    "targetHours": 2.0,
    "notes": "Editable target; no ETC shown on flowchart"
  },
  {
    "id": "13",
    "title": "Exit parking",
    "category": "End",
    "targetHours": 0.0,
    "notes": "Truck completed border proces"
  }
];
const SEED_TRUCKS = [
  {
    "trip": "TRIP-0001",
    "truck": "ABC-1234",
    "driver": "Carrier Example",
    "arrival": "2026-07-02T08:00:00"
  },
  {
    "trip": "GG-30199",
    "truck": "FPP278L",
    "driver": "",
    "arrival": "2026-06-20T00:00:00"
  },
  {
    "trip": "ALR-40274",
    "truck": "AEZ-0282",
    "driver": "",
    "arrival": "2026-07-23T00:00:00"
  },
  {
    "trip": "GG-30222",
    "truck": "FNX855L",
    "driver": "",
    "arrival": "2026-06-23T00:00:00"
  },
  {
    "trip": "GG-30215",
    "truck": "FMG120L",
    "driver": "",
    "arrival": "2026-06-24T00:00:00"
  },
  {
    "trip": "ALR-40487",
    "truck": "AFQ-5301",
    "driver": "",
    "arrival": "2026-07-29T00:00:00"
  },
  {
    "trip": "ALR-40486",
    "truck": "AEG-0265",
    "driver": "",
    "arrival": "2026-07-29T00:00:00"
  },
  {
    "trip": "LEO-155949",
    "truck": "AGL-0462",
    "driver": "",
    "arrival": "2026-06-25T00:00:00"
  },
  {
    "trip": "LEO-155939",
    "truck": "AEG-0907",
    "driver": "",
    "arrival": "2026-06-25T00:00:00"
  },
  {
    "trip": "LEO-156031",
    "truck": "ACZ-1185",
    "driver": "",
    "arrival": "2026-06-25T00:00:00"
  },
  {
    "trip": "LEO-156029",
    "truck": "ADC-1339",
    "driver": "",
    "arrival": "2026-06-25T00:00:00"
  },
  {
    "trip": "LEO-156030",
    "truck": "AGL-0332",
    "driver": "",
    "arrival": "2026-06-25T00:00:00"
  },
  {
    "trip": "ALR-40491",
    "truck": "AGZ-1199",
    "driver": "",
    "arrival": "2026-06-30T00:00:00"
  },
  {
    "trip": "ALR-40498",
    "truck": "ACL-8939",
    "driver": "",
    "arrival": "2026-07-28T00:00:00"
  },
  {
    "trip": "ALR-40500",
    "truck": "AEG-5898",
    "driver": "",
    "arrival": "2026-07-29T00:00:00"
  },
  {
    "trip": "GG-30268",
    "truck": "FPW930L",
    "driver": "",
    "arrival": "2026-06-30T00:00:00"
  },
  {
    "trip": "GG-30269",
    "truck": "FPH282L",
    "driver": "",
    "arrival": "2026-07-30T00:00:00"
  }
];
const SEED_HISTORY = [
  {
    "trip": "TRIP-0001",
    "truck": "ABC-1234",
    "time": "2026-07-02T08:00:00",
    "status": "Submission of documents to the Clearing Agent",
    "position": "Whisky",
    "comment": "Documents received",
    "user": "User"
  },
  {
    "trip": "TRIP-0001",
    "truck": "ABC-1234",
    "time": "2026-07-02T10:00:00",
    "status": "Declaration captured by Clearing Agent",
    "position": "Whisky",
    "comment": "Declaration started",
    "user": "User"
  },
  {
    "trip": "GG-30199",
    "truck": "FPP278L",
    "time": "2026-06-20T00:00:00",
    "status": "Collection of BAE",
    "position": "Whisky",
    "comment": "",
    "user": "Imported"
  },
  {
    "trip": "GG-30222",
    "truck": "FNX855L",
    "time": "2026-06-23T00:00:00",
    "status": "Submission of documents to the Clearing Agent",
    "position": "Whisky",
    "comment": "",
    "user": "Imported"
  },
  {
    "trip": "GG-30222",
    "truck": "FNX855L",
    "time": "2026-06-29T00:00:00",
    "status": "TR8/T1",
    "position": "Whisky",
    "comment": "",
    "user": "Imported"
  },
  {
    "trip": "GG-30222",
    "truck": "FNX855L",
    "time": "2026-07-02T00:00:00",
    "status": "Seguce payment",
    "position": "Whisky",
    "comment": "",
    "user": "Imported"
  }
];
