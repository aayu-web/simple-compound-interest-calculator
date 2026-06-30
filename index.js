const prompt = require('prompt-sync')()


//this is my compound intrest calculator where it takes input from the user and then calculates the compound intrest


// let init_amount = 20000
// let monthly_contribution = 400
// let number_of_year = 30 
// let interest_rate = 10

//step 1 - define a function that we use to calculate the final value of the compound intrest
function compoundInterest(init_amount, monthly_contribution, number_of_year, interest_rate) {
    let total = init_amount
    let annual_contribution = monthly_contribution * 12
    for (let i = 0; i < number_of_year; i++){
        total = total + annual_contribution
        total = total *((100 +interest_rate )/ 100)

    }
    return total.toFixed(2)


}
//step 2 - function that calculate the difference in the compound intrest

function calculateRegular(init_amount,monthly_contribution,number_of_year) {
    return(init_amount+monthly_contribution*12*number_of_year).toFixed(2)

}




//step 3 - to create a run function that then prompts the user for all the necessary inputs required to calculate the final amounts

function run() {
   let init_amount = Number(prompt("What is your initial investment? "))
let monthly_contribution = Number(prompt("What is your monthly contribution? "))
let number_of_year = Number(prompt("For how many years? "))
let interest_rate = Number(prompt("Interest rate? "))
    printOutput(init_amount , monthly_contribution , number_of_year , interest_rate)
}


//step 4 - inside of said function make a nice pretty print statement using a template literal string that gives the financial brealdown 
function printOutput(init_amount, monthly_contribution, number_of_year, interest_rate) {
    let final_amount = compoundInterest(init_amount, monthly_contribution, number_of_year, interest_rate)
    let value_without_compounding = calculateRegular(init_amount,monthly_contribution,number_of_year)
    let summary = `INIT_AMOUNT: ${init_amount}\n MONTHLY_CONTRIBUTION: ${monthly_contribution}\n NUMBER_OF_YEARS: ${number_of_year}\nINTEREST_RATE${interest_rate}\n\nFINAL_COMPOUNDED_VALUE:$${final_amount}\nREGULAR_AMOUNT: $${value_without_compounding}\nDIFFERENCE:$${final_amount - value_without_compounding}`
    console.log(summary)
}
run()