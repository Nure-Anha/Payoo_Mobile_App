document.getElementById('btnLogout').addEventListener('click', function(){
    console.log('Logouted') ;
    window.location.href = "./index.html";
})

const transactionData = []

//FUNCTION to get id's value
function getId_value(id) {
    const getIdVal = document.getElementById(id).value ;   //for form or input field otherwise it will br innertext not value
    const convert_getIdVal = parseInt(getIdVal);
    return convert_getIdVal ;
}

function toGetInnertxt (id){
    const getIDDInnr = document.getElementById(id).innerText ;
    const convert_getIDDInnr = parseInt(getIDDInnr) ;
    return convert_getIDDInnr ;
}

function toSetInnertxt (setIDInnr) {
    document.getElementById('available_bal').innerText = setIDInnr ;

}


// ADD Money 
document.getElementById('btn_add_money').addEventListener('click', function(){
    console.log('Button Clicked') ;

    const bank = document.getElementById('select_bank').value ;
    const bank_acc_no = document.getElementById('acc_num_11').value ;
    // const add_amount = parseInt(document.getElementById('amount_to_add').value);
    const add_amount = getId_value('amount_to_add');
    if(add_amount <= 0){
        alert('Invalid Amount!!!') ;
        return ;
    }

    const pin_no = getId_value('pin_digit') ;
    const validPin = 1234 ;

    // const available_balance = parseInt(document.getElementById('available_bal').innerText );
    const available_balance = toGetInnertxt('available_bal');

    // console.log(bank, bank_acc_no, add_amount, pin_no, available_balance) ;

    const new_available_balance = (available_balance + add_amount) ;
    console.log('Bal:', new_available_balance);

    if(bank_acc_no.length < 11){

        alert('Please Provide a valid account number!');
        return ;
    }

    if(pin_no !== validPin ){

        alert('Please Provide a valid PIN!');
        return ;
    }

    // document.getElementById('available_bal').innerText = new_available_balance ;
    toSetInnertxt(new_available_balance) ;
    alert('Money Added Sucessfully') ;



    const data = {
        name: 'Add Money',
        date: new Date().toLocaleTimeString() 
    }
    transactionData.push(data) ;
    console.log(transactionData) ;
})









//*******************************CASH OUT */
document.getElementById('btn_withdraw_money').addEventListener('click', function(){
    console.log('Withdraw Button Clicked') ;

    
    const agent_no = document.getElementById('agnt_num_11').value ;
    const withdrw_amount = getId_value('amount_to_wtdrw');

    const pin_noCO = getId_value('pin_digitCO') ;
    const validPinCO = 1234 ;

    // const available_balanceCO = parseInt(document.getElementById('available_bal').innerText );
    const available_balanceCO = toGetInnertxt('available_bal') ;

    if(withdrw_amount <= 0 || available_balanceCO < withdrw_amount){
        alert('Invalid Amount!!!') ;
        return ;
    }

    // console.log(bank, bank_acc_no, add_amount, pin_no, available_balance) ;

    const new_available_balanceCO = (available_balanceCO - withdrw_amount) ;
    console.log('Bal:', new_available_balanceCO);

    if(agent_no.length < 11){

        alert('Please Provide a valid Agent number!');
        return ;
    }

    if(pin_noCO !== validPinCO ){

        alert('Please Provide a valid PIN!');
        return ;
    }

    // document.getElementById('available_bal').innerText = new_available_balanceCO ;
    toSetInnertxt(new_available_balanceCO) ;
    alert('Money Withdrawed Successfully') ;

    const data = {
        name: 'Cash Out',
        date: new Date().toLocaleTimeString() 
    }
    transactionData.push(data) ;
})






//****TRANSFER MONEY */
document.getElementById('btn_transfer_money').addEventListener('click', function(){
    console.log('Withdraw Button Clicked') ;

    
    const Useragent_no = document.getElementById('userAgnt_num_11').value ;
    const trans_amount = getId_value('amount_to_trans');

    const pin_noTR = getId_value('pin_digitTR') ;
    const validPinTR = 1234 ;

    // const available_balanceCO = parseInt(document.getElementById('available_bal').innerText );
    const available_balanceCO = toGetInnertxt('available_bal') ;

    // console.log(bank, bank_acc_no, add_amount, pin_no, available_balance) ;

    const new_available_balanceTR = (available_balanceCO - trans_amount) ;
    console.log('Bal:', new_available_balanceTR);

    if(Useragent_no.length < 11){

        alert('Please Provide a valid User Agent number!');
        return ;
    }

    if(pin_noTR !== validPinTR ){

        alert('Please Provide a valid PIN!');
        return ;
    }

    // document.getElementById('available_bal').innerText = new_available_balanceCO ;
    toSetInnertxt(new_available_balanceTR) ;
    alert('Money Send Successfully') ;

    const data = {
        name: 'Transfer Money',
        date: new Date().toLocaleTimeString() 
    }
    transactionData.push(data) ;
})



/**get Bonus */
document.getElementById('btn_getBonus').addEventListener('click', function(){
    console.log('Withdraw Button Clicked') ;

    
    // const Useragent_no = document.getElementById('userAgnt_num_11').value ;
    // const trans_amount = getId_value('amount_to_trans');

    const pin_noGB = getId_value('pin_digitGB') ;
    const validPinGB = 500 ;

    // const available_balanceCO = parseInt(document.getElementById('available_bal').innerText );
    const available_balanceGB = toGetInnertxt('available_bal') ;

    // console.log(bank, bank_acc_no, add_amount, pin_no, available_balance) ;

    const new_available_balanceGB = (available_balanceGB - validPinGB) ;
    console.log('Bal:', new_available_balanceGB);

    // if(Useragent_no.length < 11){

    //     alert('Please Provide a valid User Agent number!');
    //     return ;
    // }

    if(pin_noGB !== validPinGB ){

        alert('Please Provide a valid Coupon!');
        return ;
    }

    // document.getElementById('available_bal').innerText = new_available_balanceCO ;
    toSetInnertxt(new_available_balanceGB) ;
    alert('Get Bonus Successfully') ;


    const data = {
        name: 'Get Bonus',
        date: new Date().toLocaleTimeString() 
    }
    transactionData.push(data) ;
})





//PAY BILL
document.getElementById('btn_pay').addEventListener('click', function(){
    console.log('Withdraw Button Clicked') ;

    
    const billerAcc = getId_value('biller_acc');
    const payAmount = getId_value('pay_amount') ;

    const pin_noPA = getId_value('pin_digitPA') ;
    const validPinPA = 1234 ;

    // const available_balanceCO = parseInt(document.getElementById('available_bal').innerText );
    const available_balancePA = toGetInnertxt('available_bal') ;

    // console.log(bank, bank_acc_no, add_amount, pin_no, available_balance) ;

    const new_available_balancePA = (available_balancePA - payAmount) ;
    console.log('Bal:', new_available_balancePA);

    if(billerAcc.length < 11){

        alert('Please Provide a valid Biller Account number!');
        return ;
    }

    if(pin_noPA !== validPinPA ){

        alert('Please Provide a valid PIN!');
        return ;
    }

    // document.getElementById('available_bal').innerText = new_available_balanceCO ;
    toSetInnertxt(new_available_balancePA) ;
    alert('Payment Successfully') ;


    const data = {
        name: 'Pay Bill',
        date: new Date().toLocaleTimeString() 
    }
    transactionData.push(data) ;
})


//TRANSACTION
document.getElementById('transBtn').addEventListener('click', function () {
    const transList = document.getElementById('trans_list');

    // Clear old items so they don’t duplicate
    transList.innerHTML = "";

    for(const kata of transactionData){
        const divCreate = document.createElement('div') ;
        divCreate.innerHTML = `  <div class="max-w-lg mx-auto bg-white p-[15px] mb-[20px] rounded-[20px] flex justify-between ">

    <div class="flex gap-x-3.5 ">
      <div class=" border-2 border-gray-50 rounded-full p-2 bg-gray-200">
      <img src="assets/purse1.png" alt="">
    </div>
    <div>
      <h1 class="font-semibold text-[16px]">${kata.name}</h1>
      <p class="font-normal text-[12px]">${kata.date}</p>
    </div>
    </div>

    <i class="fa-solid fa-ellipsis-vertical  pt-[15px]"></i>

  </div>`

  transList.appendChild(divCreate) ;
    }
    
})





// TOGGLING Feature 
document.getElementById('addMnyBtn').addEventListener('click', function(){
    // document.getElementById('cash_out_prnt').style.display = 'none';
    // document.getElementById('transfer_parent').style.display ='none';
    // document.getElementById('add_m_parnt').style.display = 'block';

    //color border blue
   const clkBtns = document.getElementsByClassName('tggBtnClr');

    for (const j of clkBtns) {
    // reset all buttons to gray border
    j.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    j.classList.add("border-gray-200");
    }

    // highlight only the clicked button
    document.getElementById('addMnyBtn').classList.remove("border-gray-200");
    document.getElementById('addMnyBtn').classList.add("border-[#0874f2]", "bg-[#0874f20d]");



    const tggl = document.getElementsByClassName('formTggl') ;

    for(const i of tggl){
        i.style.display = 'none' ;
    }
   document.getElementById('add_m_parnt').style.display = 'block'; 
})


document.getElementById('cashOutBtn').addEventListener('click', function(){
    // document.getElementById('add_m_parnt').style.display = 'none';
    // document.getElementById('transfer_parent').style.display ='none';
    // document.getElementById('cash_out_prnt').style.display = 'block';

    //color border blue
    const clkBtns = document.getElementsByClassName('tggBtnClr') ;

    for(const j of clkBtns){
        j.classList.remove("border-[#0874f2]","bg-[#0874f20d]");
        j.classList.add("border-gray-200");
    }
    document.getElementById('cashOutBtn').classList.remove("border-gray-200")
    document.getElementById('cashOutBtn').classList.add("border-[#0874f2]","bg-[#0874f20d]")



    const tggl = document.getElementsByClassName('formTggl') ;

    for(const i of tggl){
        i.style.display = 'none' ;
    }
   document.getElementById('cash_out_prnt').style.display = 'block'; 
})


document.getElementById('transferBtn').addEventListener('click', function(){
    // document.getElementById('add_m_parnt').style.display = 'none';
    // document.getElementById('cash_out_prnt').style.display = 'none';
    // document.getElementById('transfer_parent').style.display ='block';


    //color border blue
    const clkBtns = document.getElementsByClassName('tggBtnClr') ;

    for(const j of clkBtns){
        j.classList.remove("border-[#0874f2]","bg-[#0874f20d]");
        j.classList.add("border-gray-200");
    }
    document.getElementById('transferBtn').classList.remove("border-gray-200")
    document.getElementById('transferBtn').classList.add("border-[#0874f2]","bg-[#0874f20d]")


    

    const tggl = document.getElementsByClassName('formTggl') ;

    for(const i of tggl){
        i.style.display = 'none' ;
    }
   document.getElementById('transfer_parent').style.display = 'block'; 
    
})



document.getElementById('getBnsBtn').addEventListener('click',function() {



    //color border blue
    const clkBtns = document.getElementsByClassName('tggBtnClr') ;

    for(const j of clkBtns){
        j.classList.remove("border-[#0874f2]","bg-[#0874f20d]");
        j.classList.add("border-gray-200");
    }
    document.getElementById('getBnsBtn').classList.remove("border-gray-200")
    document.getElementById('getBnsBtn').classList.add("border-[#0874f2]","bg-[#0874f20d]")




     const tggl = document.getElementsByClassName('formTggl') ;

    for(const i of tggl){
        i.style.display = 'none' ;
    }
   document.getElementById('GtBns_parent').style.display = 'block';
})




document.getElementById('payBtn').addEventListener('click',function() {

    //color border blue
    const clkBtns = document.getElementsByClassName('tggBtnClr') ;

    for(const j of clkBtns){
        j.classList.remove("border-[#0874f2]","bg-[#0874f20d]");
        j.classList.add("border-gray-200");
    }
    document.getElementById('payBtn').classList.remove("border-gray-200")
    document.getElementById('payBtn').classList.add("border-[#0874f2]","bg-[#0874f20d]")




     const tggl = document.getElementsByClassName('formTggl') ;

    for(const i of tggl){
        i.style.display = 'none' ;
    }
   document.getElementById('pay_parent').style.display = 'block';
})





document.getElementById('transBtn').addEventListener('click',function() {

    //color border blue
    const clkBtns = document.getElementsByClassName('tggBtnClr') ;

    for(const j of clkBtns){
        j.classList.remove("border-[#0874f2]","bg-[#0874f20d]");
        j.classList.add("border-gray-200");
    }
    document.getElementById('transBtn').classList.remove("border-gray-200")
    document.getElementById('transBtn').classList.add("border-[#0874f2]","bg-[#0874f20d]")




     const tggl = document.getElementsByClassName('formTggl') ;

    for(const i of tggl){
        i.style.display = 'none' ;
    }
   document.getElementById('trans_parent').style.display = 'block';
})

