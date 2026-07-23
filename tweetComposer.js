/* Learning: slice function of JS. str_name.slice(x, y);
 x= start index, y = last index(exclusive). tweet.slice(0, 140);
 */

var tweet;
var len = 140;
tweet = prompt("Enter Tweet here...");
var remaining = len - tweet.length;
alert("You have " + remaining + " character remaining.");
var modifiedTweet = tweet.slice(0, len);
alert("Here is your Modified Tweet of " + modifiedTweet.length + "char:\n" + modifiedMesssage);
