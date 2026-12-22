document.addEventListener("DOMConetentLoaded",()=>{
    console.log("DOM is ready");

    intpageLoad();

});
function intpageLoad(){

}
let titleH1 = document.getElementById("titleH1") 
let btn1 = document.getElementById("btn1")
btn1.addEventListener("click", ()=> {
    updateTitleText("Y");

});
document.getElementById("btn2").addEventListener("click",()
)
// btn1.addEventListener("click", updateTitleText("Y"));

function updateTitleText(tav) {
     titleH1.textContent += tav;
     console.log(titleH1.textContent);


}
functiondamo1() {
 // 1. Data Structure & Constants (const/let)
        const scores = [45, 82, 60, 95, 30, 78];
        const passingGrade = 65;

        // 2. Function using ES6 Arrow Syntax & Array.filter()
        const getPassingScores = (allScores, threshold) => {
            return allScores.filter(score => score >= threshold);
        };

        // 3. Execution & Output
        const passedStudents = getPassingScores(scores, passingGrade);
        console.log("Original Scores:", scores);
        console.log("Passed Students:", passedStudents);


}












