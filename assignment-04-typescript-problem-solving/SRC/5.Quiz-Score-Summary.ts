interface Scores {
    total: number;
    average: number
}

const getQuizSummary = (scores:number[]):Scores => {
    
    if (scores.length === 0) {
        return {
            total: 0,
            average: 0
        }
    }

    let total:number = scores.reduce((sum:number, score:number) => sum + score, 0)
    
    const average:number = total / scores.length

    return {
        total,
        average
    }
    
}

console.log(getQuizSummary([8, 9, 7, 10]));
console.log(getQuizSummary([5, 5]));
console.log(getQuizSummary([]));

console.log(getQuizSummary([8, -9, 7, 10]));
console.log(getQuizSummary([5, 0]));
console.log(getQuizSummary([-0]));