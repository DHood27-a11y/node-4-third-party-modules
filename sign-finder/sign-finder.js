/* ---------------------------
💎 Sign Finder Challenge
------------------------------
Create a Node.js app that determines the astrological and zodiac signs for the user based on their birthday.

Read the instructions in the README.md file in this folder.
---------------------------- */
import horoscope from "horoscope";

//these will get user input according to place in "array"
const month = Number(process.argv[2]);
const day = Number(process.argv[3]);
const year = Number(process.argv[4]);

//If else will check if user entered all 3 numbers, if so will display according sign using getSign and zodiac sign using getZodiac
//according to article formatting for .getSign is month then day and for .getZodiac only the year

if (!month || !day || !year) {
  console.log("Please provide your birthday as mm dd yyyy");
} else {
  //get astro sign
  const astroSign = horoscope.getSign({ month, day });
  //get zodiac sign
  const zodiacSign = horoscope.getZodiac(year);

  //Show zodiac and astro sign
  console.log(`Your astrological sign is: ${astroSign}`);
  console.log(`Your zodiac sign is ${zodiacSign}`);
}
