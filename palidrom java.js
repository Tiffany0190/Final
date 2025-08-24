 <script>
        // function to handle the user input of the word
        function checkPalindrome(event){
            // prvent the form from submitting
            event.preventDefault();

            // creat a shortcut to the txtWord user input
            let userInput = document.getElementById("txtWord").value;

            // create short cut to the out put div
            let divPalinResults = document.getElementById("divPalinResults");


            console.log("userInput=" + userInput);

            // set up variable to hold if the word is a palidrome or not
            let isPalin = isPalindrome(userInput);

            //this is equivalent to isPlain == true
            if (isPalin){
                divPalinResults.textContent = userInput + "is a palindrome!";
            } 
            // this is not a palindrom
            else{
                 divPalinResults.textContent = userInput + "is not a palindrome!";
             }
        }

        // function to see if the string is a palidrome
        // stringToTest is what the user entered
        function isPalindrome(stringToTest){
            // convert the string to test to lowercase because i think its a better user experience
            // set up a variable to reverse the contents of and set it to the original string
            let stringToReverse = stringToTest.toLowerCase();
            
            //convert the string  to take "Rae" convert to an array where each lestter is is in its own slot
            // reverse the contents of our new array so now we have "e" "a" "R"
            // join the array so it becomes a string again- "eaR"
            stringToReverse = stringToReverse.split("").reverse().join("");
            
            // compare the original string to the backwards string
            // you cause either == or === 
            if (stringToTest == stringToReverse){
                // return true to the calling code
                return true;
            }

            // as a default , return false
            return false;
         }

         //console.log("radar=" + isPalindrome("radar"));
         //console.log("test=" + isPalindrome("tes"));
         //console.log("Mom=" + isPalindrome("Mom"));

         // this is testing if Mom == moM - js is case sensative so these values do not match
    </script>