number = 1
for (let i = 0; i < 6; i++) {
    data = "";
    for (let j = 1; j <= 5; j++) {
        data = data + "\t" + number;
        number++;
    }
    console.log(data, " ");
}