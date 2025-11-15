
function fdCalculator(){
    const principal=parseFloat(document.getElementById('principalAmount').value);
    const interest=parseFloat(document.getElementById('interestRate').value);
    const time=parseFloat(document.getElementById('timePeriod').value)

    if((isNaN(principal) || principal<0) || (isNaN(interest) || interest<0) || (isNaN(time) || time<0)){
        document.getElementById('result1').style.contentVisibility='visible';
        document.getElementById('result1').innerText="Enter Valid values";
    }else if(principal==0){
        document.getElementById('result1').style.contentVisibility='visible';
        document.getElementById('result1').innerText="Enter valid Principal Amount";
    }else{
        document.getElementById('result1').style.contentVisibility='visible';
        document.getElementById('result').style.contentVisibility='visible';

        const simpleInterest=principal*interest/100*time;
        const fdAmount=principal + (simpleInterest);
        document.getElementById('result1').innerText=`Interest Earned : ${simpleInterest.toFixed(2)} GH Cedis`;
        document.getElementById('result').innerText=`Maturity Amount : ${fdAmount.toFixed(2)} GH Cedis`;
    }
    
}

document.getElementById('Maturity-btn').addEventListener('click', fdCalculator);