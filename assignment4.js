  for(i=1;i<=10;i++)
 {
    console.log("Hello World");
 }

 for(i=10;i<=50;i++)
 {
   if(i%10==0)
   {
    console.log(i);
   }
 }

 for (let i = 0; i < 5; i++) {
    const name = "Sindhura";
    console.log(i);
    }
    console.log(i);

 for (var i = 0; i < 5; i++) {
    console.log(i);
    }
    console.log(i);

for(let i=1;i<=5;i++)
{
    console.log(`5 x ${i}=${5 * i}`)
}

console.log("*****");


for(let i=1;i<=4;i++)
{
 let row="";
 for(let j=1;j<=i;j++)
 {
   row+="*";
 }
 console.log(row);
}

for(let i=1;i<=4;i++)
{
    let row="";
    for(let j=1;j<=4;j++)
    {
   row+="*";
    }
    console.log(row);
}

for(let i=1;i<=8;i++)
{
    let row="";
    for(let j=1;j<=i;j++)
    {
   row+=j;
    }
    console.log(row);
}

for(let i=9;i>=1;i--)
{
    let row="";
    for(let j=9;j>=i;j--)
    {
   row+=j;
    }
    console.log(row);
}

for(let i=5;i>=1;i--)
{
    let row="";
    for(let j=1;j<=i;j++)
    {
   row+=j;
    }
    console.log(row);
}
//sum
let sum=0;
for(let i=1;i<=100;i++)
{
    sum+=i;
}
console.log(sum);

//factorial

  let num = 5;
  let fact=1
  for (let i = 1; i <= num; i++)
     {
    fact=fact*i
}
console.log(fact); 

//count
let num2=90817;
let count=0;
while(num2>0)
{
  count++;
  num2=Math.floor(num2/10);
}
console.log(count);

//reverse
let number=1234;
let reverse= 0;
while(number>0)
{
let digit=number % 10;
reverse =reverse *10 + digit;
number=Math.floor(number/10);
}
//prime
let digit=29;
let Count=0;
for(let i=1;i<=digit;i++)
{
  if(digit%i==0)
  {
    count++;
  }
}
if (Count==2)
{
  console.log("prime")
}
else
{
  console.log("not prime");
}


















