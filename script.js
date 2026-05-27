/*
  TODO: Write your FizzBuzz solution below!

  The page has:
    - <input id="numberInput">  where the user types a number
    - <button id="runBtn">       Run FizzBuzz button
    - <div id="output">          blank container for the result

  Rules:
    - Divisible by 3 AND 5  -->  display "FizzBuzz"  (check this FIRST!)
    - Divisible by only 3   -->  display "Fizz"
    - Divisible by only 5   -->  display "Buzz"
    - Otherwise             -->  display the number itself

  Tip: Use the modulo operator (%) to check divisibility.
       e.g.  num % 3 === 0  means divisible by 3

  Steps:
    1. Select the input, button, and output elements with
       document.getElementById(...)
    2. Add a "click" event listener to the run button
    3. In the listener:
       a. Read the input value and convert to a number (parseInt)
       b. Use if / else if / else to apply FizzBuzz rules
       c. Display the result inside the output element
          (e.g. output.textContent = "FizzBuzz")
          (e.g. output.style.color = "#ffd700" for FizzBuzz)
    4. Bonus: add a "keydown" listener on the input so Enter
       also triggers the run button
*/
