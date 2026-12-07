function Table() {
  for (let i = 1; i <= 10; i++) {
    console.log("24\t*\t", i, "\t=", 24 * i);
  }
}

function Timetab() {
  console.time("Time of Execuion");
  Table();
  console.timeEnd("Time of Execuion");
}
Timetab();
