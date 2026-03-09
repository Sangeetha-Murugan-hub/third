let count = 0;

function updateMessage(){

    document.getElementById("count").innerText = count;

    let message = "";

    if(count < 0){
        message = "Low Count";
    }
    else if(count > 10){
        message = "High Count";
    }

    document.getElementById("message").innerText = message;
}

function increase(){
    count++;
    updateMessage();
}

function decrease(){
    count--;
    updateMessage();
}

function resetCounter(){
    count = 0;
    updateMessage();
}
