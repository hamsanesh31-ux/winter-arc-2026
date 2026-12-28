const questions = [
["A beacon flashes at 3, 6, 12 and 24 seconds. If each time doubles, what comes next?",["30","36","48","60"],2,"Double 24 to get 48."],
["What follows B, D, G, K if the jumps keep growing by one?",["P","O","N","Q"],0,"The jumps are 2, 3, 4 and then 5. K plus 5 is P."],
["A robot faces east. It turns left, right, then right again. Each turn is 90 degrees. Where does it face?",["North","East","West","South"],3,"The robot faces north, then east, then south."],
["All rovers have wheels. No wheeled device can enter room A. Which statement must be true?",["All robots are rovers","No rover can enter A","Room A is empty","Some rovers can enter A"],1,"Every rover has the feature that bars entry."],
["Mira finished before Jai. Jai finished before Ravi. Tara finished after Ravi. Who came second among the four?",["Ravi","Tara","Jai","Mira"],2,"Their order is Mira, Jai, Ravi, Tara."],
["Shift each letter forward one place. If CAT becomes DBU, what does DOG become?",["EPH","EOG","FPH","DPI"],0,"D becomes E, O becomes P, and G becomes H."],
["Which number is not a perfect square?",["16","25","49","63"],3,"The first three are 4, 5 and 7 squared. 63 lies between 49 and 64."],
["A student ranks 8th from the front and 12th from the back. How many students are in line?",["18","19","20","21"],1,"Add 8 and 12 and subtract the student counted twice."],
["Today is Monday. What day will it be 45 days from now?",["Thursday","Friday","Wednesday","Saturday"],0,"Six full weeks leave three days after Monday."],
["A rover moves 6 m north, 8 m east and 6 m south. Where is it relative to its start?",["6 m north","14 m east","8 m east","8 m west"],2,"North and south cancel. Only the eastward movement remains."],
["Exactly one of two switches is on. The first switch is off. What is the state of the second?",["Off","On","Unknown","Both states possible"],1,"The second switch must provide the single on state."],
["Some students are runners. All runners train daily. What must follow?",["All students run","No student trains","All runners are students","Some students train daily"],3,"The students who run must train daily."],
["A clock gains 2 minutes per hour. It is correct at noon. What does it show after 3 real hours?",["3:02 PM","3:04 PM","3:06 PM","2:54 PM"],2,"Three hours add six extra minutes."],
["If a red light always triggers a buzzer and the buzzer is silent, what must be true?",["The red light is off","The red light is on","The battery is dead","A green light is on"],0,"An active red light would make silence impossible."],
["A bag has red, blue and green balls, at least two of each. How many blind draws without replacement guarantee a matching colour pair?",["2","3","6","4"],3,"The first three may all differ. The fourth must repeat one colour."],
["Three boxes weigh 2, 5 and 7 kg. Two together weigh 9 kg. Which box was left out?",["2 kg","5 kg","7 kg","None"],1,"The chosen pair must be 2 and 7, leaving 5."],
["Each term adds the previous two. What follows 2, 3, 5, 8, 13?",["18","20","21","26"],2,"Add 8 and 13 to get 21."],
["A, B and C sit in a row. B sits in the middle. A is to the right of B. Who sits on the left?",["C","A","B","Cannot tell"],0,"The only possible order from left to right is C, B, A."],
["A machine doubles an input and adds 3. Its output is 19. What was the input?",["7","8","9","11"],1,"Undo addition first, then divide 16 by 2."],
["In a group of 30, 18 play chess, 16 play carrom and 6 play neither. How many play both?",["4","6","8","10"],3,"24 play at least one game. Adding 18 and 16 counts 10 people twice."]
];
if(typeof module !== "undefined") module.exports = questions;
