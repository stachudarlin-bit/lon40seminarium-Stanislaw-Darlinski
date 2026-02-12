function validate(){

    let inputs = document.querySelectorAll("input");

    for(let i=0;i<inputs.length;i++){

        if(inputs[i].value !== ""){

            if(inputs[i].value <= 0){

                alert("Wszystkie liczby muszą być większe od 0");
                return false;
            }
        }
    }

    return true;
}
