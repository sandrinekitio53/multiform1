document.getElementById('myForm').addEventListener('submit', function (event) {
    event.preventDefault();
    const Names = document.getElementById('names').value.trim();
    const Email = document.getElementById('emails').value.trim();
    const Numb = document.getElementById('Pnumber').value.trim();
    const Perror = document.getElementById('Perror');
    const Nerror = document.getElementById('Nerror');
    const Eerror = document.getElementById('Eerror');

    if (Names === ' ' || Email === ' ' || Numb === '') {
        Perror.textContent = "'This field is required'";
        Eerror.textContent = "'This field is required'";
        Nerror.textContent = "'This field is required'";
        return false;
    }
    const emailRegex = new RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]");
    if (!emailRegex.test(Email)) {
        Eerror.textContent = "Please enter a  vaild email address";
        return false;
    }
    if (!/^\d{9,12}$/.test(Numb)) {
        Perror.textContent = "Number must be exactly 9 digits";
        document.getElementById("Pnumber").style.borderColor ="red";
        return false;
    }
    
    document.getElementById('step2').style.display = 'flex';
    document.getElementById('myForm').style.display = ' none';
    return true;
});

document.getElementById('step2').addEventListener('submit', function (event) {
    event.preventDefault();
    const yearAmt = document.querySelectorAll('.box .yearlyoffer');
    const yearParag = document.querySelectorAll('.box p:not(.yearlyoffer)');
    const monthMode = document.getElementById('mode');
    const YearModes = document.getElementById('modes');
    const monthLabel = document.querySelectorAll('#mode1 p:first-child , #mode2 p:first-child');
    const yearLabel = document.querySelectorAll('#mode1 p:last-child , #mode2 p:last-child');
    const goBack = document.getElementById('goback');

    let isYear = false;
    function changeDisplay(){
        if(isYear){
            monthMode.style.display = 'none';
            YearModes.style.display = 'flex';

            yearAmt.forEach(offer =>{
                offer.style.display ='block';
            });
            yearParag.forEach(priceTag =>{
                let currentText = priceTag.textContent;
                if(currentText.includes('/mo')){
                    let priceValue = parseFloat(currentText.replace('$','').replace('/mo','').trim());
                    let yearlyPrice = priceValue * 10;
                    priceTag.textContent = `$${yearlyPrice}/yr`;
                }
            });
            monthLabel.forEach(label => label.classList.remove('activemode'));
            yearLabel.forEach(label => label.classList.add('activemode'));
        }else{
            YearModes.style.display = 'none';
            monthMode.style.display = 'flex';

            yearAmt.forEach(offer =>{
                offer.style.display ='block';
            });
            yearParag.forEach(priceTag =>{
                let currentText = priceTag.textContent;
                if(currentText.includes('/yr')){
                    let priceValue = parseFloat(currentText.replace('$','').replace('/yr','').trim());
                    let monthlyPrice = priceValue / 10;
                    priceTag.textContent = `$${monthlyPrice}/mo`;
                }
            });
            yearLabel.forEach(label => label.classList.remove('activemode'));
            monthLabel.forEach(label => label.classList.add('activemode'));
        }
    };

    changeDisplay();

    monthMode.addEventListener('click', () => {
        isYear = false;
        changeDisplay();
    });
    YearModes.addEventListener('click', () => {
        isYear = true;
        changeDisplay();
    });

    const nextstep2Btn = document.getElementById('next1');
    if(nextstep2Btn){
        nextstep2Btn.addEventListener('click' , function(event){
            event.preventDefault();

            document.getElementById('step3').style.display = 'flex';
            document.getElementById('step2').style.display = ' none';
        });
    }

    goBack.addEventListener('click', function () {
        document.getElementById('step2').style.display = 'none';
        document.getElementById('myForm').style.display = 'block';
    });
});

document.getElementById('step3').addEventListener('submit', function(event){
    event.preventDefault();
    const yearPrice = document.querySelectorAll('.pricelabel');
    const goBack = document.getElementById('goback');

    yearPrice.forEach(priceGiven => {
        let actualText = priceGiven.textContent;
        if(actualText.includes('/mo')){
            let priceAmt = parseFloat(actualText.replace('$','').replace('/mo','').trim());
            let actualPrice = priceAmt * 10;
            priceGiven.textContent = `$${actualPrice}/yr`;
            priceGiven.style.color = 'blue';
            document.getElementsByTagName('.box5 .txt span').textContent = `Yearly`;
        }
        else{
            if(actualText.includes('/yr')){
                let priceAmt = parseFloat(actualText.replace('$','').replace('/yr',''));
                let actualPrice = priceAmt / 10;
                    priceGiven.textContent = `$${actualPrice}/mo`;
           }
        }
    });

    const nextstep2Btn = document.getElementById('next2');
    if(nextstep2Btn){
        nextstep2Btn.addEventListener('click' , function(event){
            event.preventDefault();

            document.getElementById('step4').style.display = 'flex';
            document.getElementById('step3').style.display = ' none';
        });
    }

   goBack.addEventListener('click', function () {
        document.getElementById('step3').style.display = 'none';
        document.getElementById('step2').style.display = 'block';
    });

});
 const nextstep3Btn = document.getElementById('next3');
    if(nextstep3Btn){
        nextstep3Btn.addEventListener('click' , function(event){
            event.preventDefault();

            document.getElementById('step5').style.display = 'flex';
            document.getElementById('step4').style.display = ' none';
        });  
    }

 const s1Part = document.getElementById('myForm');
 const s2Part = document.getElementById('step2');
 const s3Part = document.getElementById('step3');
 const s4Part = document.getElementById('step4');
 const s5Part = document.getElementById('step5');
 const step1Shown = document.getElementById('Btn1');
 const step2Shown = document.getElementById('Btn2');
 const step3Shown = document.getElementById('Btn3');
 const step4Shown = document.getElementById('Btn4');

if(step1Shown) {
    step1Shown.addEventListener('click',(event) =>{
        event.preventDefault();
        if(s1Part){
            s1Part.style.display = 'block';
          s2Part.style.display = 'none';
          s3Part.style.display = 'none';
          s4Part.style.display = 'none';
          s5Part.style.display = 'none';
        }
    });
}
if(step2Shown) {
    step2Shown.addEventListener('click',(event) =>{
        event.preventDefault();
        if(s2Part){
            s2Part.style.display = 'block';
            s1Part.style.display = 'none';
          s3Part.style.display = 'none';
          s4Part.style.display = 'none';
          s5Part.style.display = 'none';
        }
        document.getElementById('btn').style.backgroundColor = 'black';
    });
}
if(step3Shown) {
    step3Shown.addEventListener('click',(event) =>{
        event.preventDefault();
        if(s3Part){
            s3Part.style.display = 'block';
            s1Part.style.display = 'none';
          s2Part.style.display = 'none';
          s4Part.style.display = 'none';
            s5Part.style.display = 'none';
        }
    });
}
if(step4Shown) {
    step4Shown.addEventListener('click',(event) =>{
        event.preventDefault();
        if(s4Part){
            s4Part.style.display = 'block';
            s1Part.style.display = 'none';
          s3Part.style.display = 'none';
          s2Part.style.display = 'none';
            s5Part.style.display = 'none';
        }
    });
}
document.addEventListener('DOMContentLoaded', function(event){
    event.preventDefault();
    document.getElementById('step2').style.display = 'none';
    document.getElementById('step3').style.display = 'none';
    document.getElementById('step4').style.display = 'none';
    document.getElementById('step5').style.display = 'none';
    document.getElementById('myForm').style.display = 'block';
});