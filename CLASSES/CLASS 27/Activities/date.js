let events = [
  { id: 1, date: new Date("2025-05-15") },
  { id: 2, date: new Date("2021-01-10") },
  { id: 3, date: new Date("2023-11-20") },
  { id: 4, date: new Date("2020-08-05") },
  { id: 5, date: new Date("2024-02-28") },
];
console.log(events);
let asce = [...events].sort((a, b) => a.date - b.date);
let dessce = [...events].sort((a, b) =>   b.date - a.date);

console.log("Dates in Ascending Order: ", asce);
console.log("Dates in Descending Order: ", dessce);


