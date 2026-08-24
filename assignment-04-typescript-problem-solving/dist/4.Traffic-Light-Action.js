"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const getTrafficAction = (light) => {
    if (light === "red") {
        return "Stop";
    }
    else if (light === "yellow") {
        return "Slow Down";
    }
    return "Go";
};
console.log(getTrafficAction("red"));
//# sourceMappingURL=4.Traffic-Light-Action.js.map