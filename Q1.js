function convertTemperature(temp, scale) {
    if (scale === "C" || scale === "c") {
        return (temp * 9/5) + 32;
    } else if (scale === "F" || scale === "f") {
        return (temp - 32) * 5/9;
    } else {
        console.log("เลือกแค่ 'C' หรือ 'F'");
    }
}
console.log(convertTemperature(10, "c"))