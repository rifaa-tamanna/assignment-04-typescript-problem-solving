type Light = "red" | "yellow" | "green"

type Output = "Stop" | "Slow Down" | "Go"

const getTrafficAction = (light:Light):Output => {
    
    if (light === "red") {
        return "Stop";
    } else if (light === "yellow") {
        return "Slow Down"
    }

    return "Go"

}

console.log(getTrafficAction("red"));
console.log(getTrafficAction("yellow"));
console.log(getTrafficAction("green"));