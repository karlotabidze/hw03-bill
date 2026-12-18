// დავალება: ანგარიშის გაყოფა მეგობრებზე

// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;
const isEven = friends % 2 === 0;
const canPay = wallet >= share && bill > 0;
console.log(`ანგარიში: ${bill}`);
console.log(`თითოს წილი: ${share}, ნაშთი: ${leftover}`);
console.log(`მეგობრების რაოდენობა ლუწია: ${isEven}`);
console.log(`შეუძლია გადახდა: ${canPay}`);
console.log(Number("ten")); // NaN (Not a Number): "ten" სიტყვაა და არა ციფრები, ამიტომ Number() მას რიცხვად ვერ აქცევს
