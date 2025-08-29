// console.log('Connected')

// LOGIN Button
document.getElementById('btn_login').addEventListener('click', function(e){ 
    e.preventDefault();           // stops form from refreshing cz button is in form section so it imagines this btn as submit form so use e. or if not use this e. ten needs to use type="button"  in button
    console.log('Login Button Clicked');
    const mobileNum = 12345678945 ;
    const pinNum = 1234 ;

    // converted values 
    const mobVal = document.getElementById('mob_num').value;
    const mobValConvrt = parseInt(mobVal);
    const pinVal = document.getElementById('pin_num').value;
    const pinValConvrt = parseInt(pinVal);
 
    //LOGIN OR Wrong
    if(mobValConvrt === mobileNum && pinValConvrt === pinNum){
        console.log('Logged in Successfully');
        window.location.href = "./home.html";
    }
    else{
        console.log('Wrong Input');
        alert("Invalid Input")
    }


})