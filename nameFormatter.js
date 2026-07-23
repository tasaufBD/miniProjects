//Manual Name formatting, no built in functions.
//Learning: str.slice(x, y); str.toUpperCase(); str.toLowerCase();
var lname;
lname = prompt("What's your last name? ");
var firstChar = lname.slice(0,1);
var otherChar = lname.slice(1, lname.length);
var formattedName = firstChar.toUpperCase() + otherChar.toLowerCase();
alert("Hello, " + formattedName + "\n           Welcome to my site!");
