const form=document.querySelector('form')

//const weight=parseInt(document.querySelector('weight').value)
// this above thing should be written inside the function as we will select the values when someone clicks the submit button.
//if we put this here, then it will the take the value when the page reloads which will create mishap.

form.addEventListener('submit', function(e){
    e.preventDefault()
    // this prevents the form to get submitted to the server as form of url

    const height=parseInt(document.querySelector('#height').value)
    const weight=parseInt(document.querySelector('#weight').value)
    const result=document.querySelector('.results')


    if(height < 0 || height===''|| isNaN(height)){
        result.innerHTML=`Please give a valid height: ${height}`
    }
    else if(weight<0 || weight===''|| isNaN(weight)){
        result.innerHTML=`Please give a valid weight: ${weight}`
    }
    else{
        const bmi=(weight/((height*height)/1000)).toFixed(2)
        result.innerHTML = `<span>${bmi}</span>`
    }
})