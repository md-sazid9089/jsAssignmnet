//1
function reverse(name){
    let reversedName ='';
    for(let i=name.length-1;i>=0;i--){
        reversedName+=name[i];
    }
    return reversedName;
}
console.log(reverse("Sazid"));
//2
function checkVowel(name){
if(name=='a'||name=='e'||name=='i'|| name=='o'||name=='u'||name=='A'||name=='E'||name=='I'||name=='O'||name=='U'){
    console.log(true);
}
else{
    console.log(false);
}
}
checkVowel('A');
//3
function checkPalindrome(name){
    let reversedName ='';   
    for(let i=name.length-1;i>=0;i--){
        reversedName+=name[i];
    }
    if(reversedName==name){
        console.log(true);
    }
    else{
        console.log(false);
    }
}
checkPalindrome('madam');
//4
function maximum(num1,num2,num3){
    if(num1>=num2 && num1>=num3){
        console.log(num1);
    }
    else if(num2>=num1 && num2>=num3){
        console.log(num2);
    }
    else{
        console.log(num3);
    }
}
maximum(10,20,30);
//5
function removeDuplicate(arr){
    let uniqueArr=[];
    for(let i=0;i<arr.length;i++){
        if(!uniqueArr.includes(arr[i])){
            uniqueArr.push(arr[i]);
        }
    }
    console.log(uniqueArr);
}
removeDuplicate([1,2,2,3,4,4,5]);
//6
function sumOfAllNumber(num){
    let sum=0;
    for(let i=1;i<=num;i++){
        sum+=i;
    }   
    console.log(sum);
}
sumOfAllNumber(5);
//7
function detectEven(num){
    if(num%2==0){
        console.log(true);
    }
    else{
        console.log(false);
    }       
}
detectEven(4);
//8
function capitalizeFirstLetter(name){
    let capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);
    console.log(capitalizedName);
}   
capitalizeFirstLetter('sazid');

//9
function checkfactorial(num){
    let fact=1; 
    for(let i=1;i<=num;i++){
        fact*=i;
    }   
    console.log(fact);
}
checkfactorial(5);
//10
function pingPong(num){
    for(let i=1;i<=num;i++){
        if(i%3==0 && i%5==0){       
            console.log('pingpong');
        }
        else if(i%3==0){
            console.log('ping');
        }
        else if(i%5==0){
            console.log('pong');
        }
        else{
            console.log(i);
        }
    }
}
pingPong(15);