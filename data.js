/* Grade 5 Math lesson data. To publish a lesson: fill its entry and set published: true.
   Quiz levels: 0 Warm-Up (green, the book's worked examples), 1 Test Ready (yellow, the book's On My Own pages),
   2 Boss Level (red, the book's reasoning problems plus harder versions of its word problems).
   Warm-Up + Test Ready complete the lesson; Boss Level earns the trophy.
   Each question: q, o (options: text, or {fig:[lo,hi,[dots]]}), a (answer index), why, p (book page),
   ex: [slide number, label] for "See the example", t: video time for "Watch that part".
   Fractions: write {3/4} and 2{3/4}. The site shows them stacked. */
const UNITS = [
  { n: 8, title: "Divide Decimals", pages: "1–34", open: true },
  { n: 9, title: "Add and Subtract Fractions", pages: "35–80", open: true },
  { n: 10, title: "Multiply Fractions", pages: "81–126", open: true }
];

/* Term 2 starts Monday 4 Jan 2027. Each lesson opens on the Monday of its SS&IP week,
   or earlier for a student who finishes the lesson before it. Lesson 8-1 is always open.
   If the Ramadan timetable shifts the weeks, change TERM_START or a lesson's week. */
const TERM_START = "2027-01-04";

/* Student logins and tracking. TRACKER_URL is the web app address from the private Google Sheet (see tools/tracker).
   While it is "", the site runs with no logins. Never put login codes in this file: this repo is public. */
const TRACKER_URL = "https://script.google.com/macros/s/AKfycbwtCfRbVkEng_2jAw_xrfl0SpaXgCaU2rkBJu8XK9-3B8f2AihY6W_Y1nAfmPxWcpRnBA/exec";
const CLASSES = {
  "5A": { name: "Al Sidr", icon: "🌳", about: "A strong tree of the UAE" },
  "5B": { name: "Al Sadu", icon: "🧶", about: "Traditional Emirati weaving" }
};

const LEVELS = [
  { name: "Level 1 · Warm-Up", short: "Warm-Up", color: "green", icon: "🟢", note: "Questions just like the worked examples in the book." },
  { name: "Level 2 · Test Ready", short: "Test Ready", color: "yellow", icon: "🟡", note: "Questions from the book's On My Own pages. These are like your test!" },
  { name: "Level 3 · Boss Level", short: "Boss Level", color: "red", icon: "🔴", note: "Hard thinking questions based on the book's problems. Beat the boss to win the trophy!" }
];

const LESSONS = [
  { id: "8-1", unit: 8, week: 1, title: "Division Patterns with Decimals and Powers of 10", pages: "3–6", published: true,
    ican: "I can use place-value patterns to divide a decimal by a power of 10, and explain the patterns.",
    video: "assets/8-1/video.mp4", poster: "assets/8-1/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/8-1/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/8-1/Lesson_8-1_Division_Patterns_with_Decimals_and_Powers_of_10_Slides.pdf",
    words: [["Power of 10", "قوة العدد 10", "Numbers like 10, 100 and 1,000. Also 0.1 and 0.01."], ["Decimal", "عدد عشري", "A number with a decimal point. Example: 37.5"], ["Quotient", "ناتج القسمة", "The answer to a division problem."], ["Place value", "القيمة المكانية", "The value of a digit because of its place."], ["Shift", "إزاحة", "Move. The digits move left or right."]],
    notes: ["÷ 10: digits shift 1 place right. 37.5 ÷ 10 = 3.75", "÷ 100: digits shift 2 places right. 37.5 ÷ 100 = 0.375", "÷ 0.1: digits shift 1 place left. 37.5 ÷ 0.1 = 375", "÷ 0.01: digits shift 2 places left. 37.5 ÷ 0.01 = 3,750", "Think: Dividing by a number less than 1 makes the quotient greater."],
    quizzes: [
      [
        {"q": "A rope is 37.5 meters long. It is cut into 10 equal pieces. How long is each piece?", "o": ["0.375 meter", "37.5 meters", "375 meters", "3.75 meters"], "a": 3, "why": "Divide by 10. The digits shift 1 place right: 37.5 ÷ 10 = 3.75.", "p": 4, "ex": [4, "Divide by 10 and 100 · p. 4"], "t": 8.2},
        {"q": "What is 37.5 ÷ 100?", "o": ["0.375", "3,750", "375", "3.75"], "a": 0, "why": "The digits shift 2 places right: 37.5 ÷ 100 = 0.375.", "p": 4, "ex": [4, "Divide by 10 and 100 · p. 4"], "t": 8.2},
        {"q": "You divide a number by 0.1. How do the digits shift?", "o": ["2 places to the left", "1 place to the right", "1 place to the left", "They do not move"], "a": 2, "why": "Dividing by 0.1 makes the number 10 times as much, so the digits shift 1 place left.", "p": 4, "ex": [5, "Divide by 0.1 and 0.01 · p. 4"], "t": 22.2},
        {"q": "What is 37.5 ÷ 0.01?", "o": ["37,500", "3,750", "375", "0.375"], "a": 1, "why": "The digits shift 2 places left: 37.5 ÷ 0.01 = 3,750.", "p": 4, "ex": [5, "Divide by 0.1 and 0.01 · p. 4"], "t": 22.2},
        {"q": "Oscar has $1.20. He has only dimes ($0.10 each). How many dimes does he have?", "o": ["0.12", "120", "1.2", "12"], "a": 3, "why": "1.20 ÷ 0.10 = 12. He has 12 dimes.", "p": 4, "ex": [6, "Work Together · Coins · p. 4"], "t": 22.2}
      ],
      [
        {"q": "What is 64.2 ÷ 100?", "o": ["6.42", "642", "6,420", "0.642"], "a": 3, "why": "Shift 2 places right: 64.2 ÷ 100 = 0.642.", "p": 5, "ex": [7, "See the Pattern · p. 5"], "t": 36.0},
        {"q": "What is 91.4 ÷ 0.1?", "o": ["9,140", "9.14", "914", "0.914"], "a": 2, "why": "Shift 1 place left: 91.4 ÷ 0.1 = 914.", "p": 5, "ex": [5, "Divide by 0.1 and 0.01 · p. 4"], "t": 22.2},
        {"q": "What is 50.5 ÷ 0.01?", "o": ["5,050", "0.505", "50,500", "505"], "a": 0, "why": "Shift 2 places left: 50.5 ÷ 0.01 = 5,050.", "p": 5, "ex": [5, "Divide by 0.1 and 0.01 · p. 4"], "t": 22.2},
        {"q": "Elisha buys a trumpet for $145.50. She makes 10 equal payments. How much is each payment?", "o": ["$1.45", "$14.55", "$1,455.00", "$145.50"], "a": 1, "why": "145.50 ÷ 10 = 14.55. Each payment is $14.55.", "p": 5, "ex": [8, "Equal Payments · p. 5"], "t": 8.2},
        {"q": "What is 444.8 ÷ 100?", "o": ["44,480", "44.48", "0.4448", "4.448"], "a": 3, "why": "Shift 2 places right: 444.8 ÷ 100 = 4.448.", "p": 5, "ex": [4, "Divide by 10 and 100 · p. 4"], "t": 8.2}
      ],
      [
        {"q": "Danny walked 567.3 miles in 100 days. Michelle walked 567.3 miles, 0.1 mile each day. Which sentence is true?", "o": ["Danny walked for more days. Michelle walked farther each day.", "Michelle walked for more days and farther each day.", "They walked for the same number of days.", "Michelle walked for more days. Danny walked farther each day."], "a": 3, "why": "Danny: 567.3 ÷ 100 = 5.673 miles each day. Michelle: 567.3 ÷ 0.1 = 5,673 days.", "p": 5, "ex": [7, "See the Pattern · p. 5"], "t": 36.0},
        {"q": "Paul has 32.4 mL of solution. He uses 0.1 mL for each trial. He says he can do 3.24 trials. What was his mistake?", "o": ["He made no mistake.", "He shifted the digits right. The answer is 324.", "He shifted the digits left. The answer is 0.324.", "He should multiply by 0.1. The answer is 32.4."], "a": 1, "why": "32.4 ÷ 0.1 = 324. The digits must shift left, because many 0.1s fit in 32.4.", "p": 6, "ex": [9, "Find the Mistake · p. 6"], "t": 22.2},
        {"q": "7 ÷ 0.01 = 700 ÷ x. What is x?", "o": ["0.01", "100", "1", "10"], "a": 2, "why": "Multiply 7 and 0.01 by 100. You get 700 and 1. So x = 1.", "p": 6, "ex": [7, "See the Pattern · p. 5"], "t": 36.0},
        {"q": "A shop has 86.5 kg of dates. First, it shares all the dates equally into 10 boxes. Then it puts the dates from ONE box into bags of 0.01 kg. How many bags does one box fill?", "o": ["865", "8,650", "86.5", "8.65"], "a": 0, "why": "One box: 86.5 ÷ 10 = 8.65 kg. Bags: 8.65 ÷ 0.01 = 865.", "p": 6, "ex": [6, "Work Together · Coins · p. 4"], "t": 22.2},
        {"q": "Which division has the greatest quotient?", "o": ["42 ÷ 1", "42 ÷ 0.2", "420 ÷ 10", "4.2 ÷ 0.01"], "a": 3, "why": "4.2 ÷ 0.01 = 420. The others are 42, 42 and 210.", "p": 6, "ex": [7, "See the Pattern · p. 5"], "t": 36.0}
      ]
    ] },
  { id: "8-2", unit: 8, week: 1, title: "Estimate Quotients of Decimals", pages: "7–10", published: true,
    ican: "I can estimate quotients of decimals, and use my estimate to check if an answer is reasonable.",
    video: "assets/8-2/video.mp4", poster: "assets/8-2/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/8-2/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/8-2/Lesson_8-2_Estimate_Quotients_of_Decimals_Slides.pdf",
    words: [["Estimate", "تقدير", "Find a number that is close to the exact answer."], ["Compatible numbers", "أعداد متناغمة", "Numbers that are easy to divide. Example: 300 and 5"], ["Dividend", "المقسوم", "The number you divide. In 12 ÷ 3, it is 12."], ["Divisor", "المقسوم عليه", "The number you divide by. In 12 ÷ 3, it is 3."], ["Quotient", "ناتج القسمة", "The answer to a division problem. In 12 ÷ 3, it is 4."]],
    notes: ["Estimate: find a number close to the exact answer.", "Compatible numbers: close to the real numbers and easy to divide.", "Decimal divisor? Multiply both numbers by 10 or 100 first. 29.7 ÷ 0.5 is the same as 297 ÷ 5.", "Check: Is the answer close to the estimate? If not, look for a mistake."],
    quizzes: [
      [
        {"q": "29.7 ÷ 0.5. Multiply both numbers by 10. Which expression is the same?", "o": ["297 ÷ 5", "297 ÷ 0.5", "29.7 ÷ 5", "2,970 ÷ 5"], "a": 0, "why": "29.7 × 10 = 297 and 0.5 × 10 = 5. Multiply BOTH numbers by 10.", "p": 8, "ex": [4, "Use Compatible Numbers · p. 8"], "t": 8.1},
        {"q": "Which compatible numbers are best for 297 ÷ 5?", "o": ["297 and 6", "500 and 5", "200 and 5", "300 and 5"], "a": 3, "why": "297 is very close to 300, and 300 ÷ 5 = 60 is easy.", "p": 8, "ex": [4, "Use Compatible Numbers · p. 8"], "t": 8.1},
        {"q": "A teacher has 29.7 meters of fabric. Each costume uses 0.5 meter. About how many costumes can she make?", "o": ["About 600", "About 6", "About 60", "About 15"], "a": 2, "why": "29.7 ÷ 0.5 is the same as 297 ÷ 5. Use 300 ÷ 5 = 60.", "p": 8, "ex": [4, "Use Compatible Numbers · p. 8"], "t": 8.1},
        {"q": "A car wash uses 247.5 liters of soap in one day. Each car uses 5.7 liters. Which is the best estimate for the number of cars?", "o": ["About 25", "About 50", "About 500", "About 5"], "a": 1, "why": "Use 250 ÷ 5 = 50.", "p": 8, "ex": [6, "Work Together · Car Wash · p. 8"], "t": 31.7},
        {"q": "What are compatible numbers?", "o": ["Numbers that are easy to divide", "Numbers greater than 100", "Numbers that are exact", "Numbers with no decimals"], "a": 0, "why": "Compatible numbers are close to the real numbers and easy to divide.", "p": 8, "ex": [5, "3 Steps to Estimate · p. 8"], "t": 8.1}
      ],
      [
        {"q": "Which is the best estimate for 36.8 ÷ 5.7?", "o": ["60", "16", "6", "0.6"], "a": 2, "why": "Use 36 ÷ 6 = 6.", "p": 9, "ex": [5, "3 Steps to Estimate · p. 8"], "t": 8.1},
        {"q": "Which is a reasonable quotient for 7.78 ÷ 0.84?", "o": ["1.92", "0.92", "92", "9.2"], "a": 3, "why": "Estimate: 8 ÷ 1 = 8. The closest answer is 9.2.", "p": 9, "ex": [7, "Is It Reasonable? · p. 9"], "t": 48.4},
        {"q": "Which is a reasonable quotient for 23.4 ÷ 3.2?", "o": ["7.3", "70.3", "780.3", "73.3"], "a": 0, "why": "Estimate: 24 ÷ 3 = 8. The closest answer is 7.3.", "p": 9, "ex": [7, "Is It Reasonable? · p. 9"], "t": 48.4},
        {"q": "Which is a reasonable quotient for 13.2 ÷ 7.4?", "o": ["17.2", "1.7", "10.7", "170.3"], "a": 1, "why": "Estimate: 14 ÷ 7 = 2. The closest answer is 1.7.", "p": 9, "ex": [7, "Is It Reasonable? · p. 9"], "t": 48.4},
        {"q": "Laraine has $13. Games cost $3.99 each. About how many games can she buy?", "o": ["About 3", "About 30", "About 10", "About 6"], "a": 0, "why": "Use 12 ÷ 4 = 3.", "p": 10, "ex": [8, "How Many Can She Buy? · p. 10"], "t": 63.8}
      ],
      [
        {"q": "Tess says 10.5 ÷ 2.1 is 0.5. How do you respond?", "o": ["Not reasonable. 10 ÷ 2 = 5, and 0.5 is too small.", "Not reasonable. The quotient should be about 50.", "Reasonable. Both numbers are decimals.", "Reasonable. 10 ÷ 2 = 5, and 0.5 is close to 5."], "a": 0, "why": "Estimate: 10 ÷ 2 = 5. Her answer 0.5 is not close to 5.", "p": 10, "ex": [9, "Find the Mistake · p. 10"], "t": 48.4},
        {"q": "Janet has $15.37 for bus rides. Each ride costs $2.25. She estimates 16 ÷ 2 = 8 rides. Can she really take 8 rides?", "o": ["No. She can take only 2 rides.", "Yes. 8 rides cost $15.37.", "Yes. 8 rides cost $16.00.", "No. 8 rides cost $18.00."], "a": 3, "why": "2.25 × 8 = 18. She has only $15.37, so 8 is an overestimate. She can take 6 rides.", "p": 10, "ex": [8, "How Many Can She Buy? · p. 10"], "t": 63.8},
        {"q": "Which expression has an estimated quotient of 6?", "o": ["62.4 ÷ 5.1", "32.4 ÷ 5.1", "3.24 ÷ 5.1", "32.4 ÷ 0.51"], "a": 1, "why": "Use 30 ÷ 5 = 6.", "p": 10, "ex": [5, "3 Steps to Estimate · p. 8"], "t": 8.1},
        {"q": "You estimate 29.7 ÷ 0.5 with 300 ÷ 5 = 60. Is the exact quotient less than or greater than 60?", "o": ["Greater than 60, because 0.5 is a decimal", "Greater than 60, because 297 is less than 300", "Less than 60, because 297 is less than 300", "Exactly 60"], "a": 2, "why": "You made the dividend bigger (297 to 300). So the estimate is a little too big. The exact quotient is less: 297 ÷ 5 = 59.4.", "p": 8, "ex": [4, "Use Compatible Numbers · p. 8"], "t": 8.1},
        {"q": "A shop has 247.5 liters of juice. Small bottles hold 0.48 liter. Big bottles hold 2.4 liters. About how many MORE small bottles than big bottles can it fill?", "o": ["About 400", "About 500", "About 100", "About 40"], "a": 0, "why": "Small: 250 ÷ 0.5 = 500. Big: 250 ÷ 2.5 = 100. Then 500 − 100 = 400.", "p": 8, "ex": [6, "Work Together · Car Wash · p. 8"], "t": 31.7}
      ]
    ] },
  { id: "8-3", unit: 8, week: 2, title: "Represent Division of Decimals by a Whole Number", pages: "11–14", published: true,
    ican: "I can show division of decimals by whole numbers using equal sharing or equal grouping.",
    video: "assets/8-3/video.mp4", poster: "assets/8-3/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/8-3/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/8-3/Lesson_8-3_Represent_Division_of_Decimals_by_a_Whole_Number_Slides.pdf",
    words: [["Decimal grid", "شبكة عشرية", "A square cut into 10 or 100 equal parts. The square is 1 whole."], ["Tenths", "أجزاء من عشرة", "10 equal parts of 1 whole. 0.1 is one tenth."], ["Hundredths", "أجزاء من مئة", "100 equal parts of 1 whole. 0.01 is one hundredth."], ["Partition", "تجزئة", "Cut or share into equal parts."], ["Equal groups", "مجموعات متساوية", "Groups that have the same amount."]],
    notes: ["Tenths: 1 whole is 10 tenths. 4.8 is 48 tenths.", "Hundredths: 1 whole is 100 hundredths. 1.83 is 183 hundredths.", "Divide: share the parts into equal groups. 48 tenths ÷ 4 is 12 tenths.", "Write the quotient: 12 tenths is 1.2. So 4.8 ÷ 4 = 1.2.", "Check: multiply back. 1.2 × 4 = 4.8"],
    quizzes: [
      [
        {"q": "The grids show 4.8. How many tenths are shaded?", "o": ["48", "12", "4.8", "480"], "a": 0, "why": "4 wholes is 40 tenths. 40 + 8 = 48 tenths.", "p": 12, "ex": [4, "Show 4.8 with Tenths · p. 12"], "t": 8.1, "img": "assets/8-3/q1-1.png"},
        {"q": "4.8 is shared into 4 equal groups. How many tenths are in each group?", "o": ["4", "16", "12", "48"], "a": 2, "why": "48 tenths ÷ 4: 48 ÷ 4 = 12 tenths.", "p": 12, "ex": [5, "Share into 4 Equal Groups · p. 12"], "t": 8.1, "img": "assets/8-3/q1-2.png"},
        {"q": "Dakotah puts $4.80 equally into 4 banks. How much money is in each bank?", "o": ["$0.80", "$1.20", "$12.00", "$0.12"], "a": 1, "why": "4.80 ÷ 4 = 1.20. Each bank gets $1.20.", "p": 12, "ex": [5, "Share into 4 Equal Groups · p. 12"], "t": 8.1},
        {"q": "Gina has 1.83 kilograms of trail mix. She fills 3 bags equally. How much is in each bag?", "o": ["6.1 kilograms", "61 kilograms", "0.061 kilogram", "0.61 kilogram"], "a": 3, "why": "183 hundredths ÷ 3 is 61 hundredths: 1.83 ÷ 3 = 0.61.", "p": 12, "ex": [6, "Work Together · Use Hundredths · p. 12"], "t": 27.3},
        {"q": "Which grid is best to show 1.83?", "o": ["A tenths grid", "A grid with 8 parts", "A hundredths grid", "A grid with 3 parts"], "a": 2, "why": "1.83 has 2 decimal places, so use hundredths. 1.83 is 183 hundredths.", "p": 12, "ex": [7, "Tenths or Hundredths? · p. 13"], "t": 27.3}
      ],
      [
        {"q": "What is 3.5 ÷ 7?", "o": ["2", "0.05", "5", "0.5"], "a": 3, "why": "35 tenths ÷ 7 is 5 tenths: 3.5 ÷ 7 = 0.5.", "p": 13, "ex": [8, "When the Quotient Is Less Than 1 · p. 13"], "t": 42.8},
        {"q": "What is 4.53 ÷ 3?", "o": ["1.5", "15.1", "1.51", "0.151"], "a": 2, "why": "453 hundredths ÷ 3 is 151 hundredths: 4.53 ÷ 3 = 1.51.", "p": 13, "ex": [6, "Work Together · Use Hundredths · p. 12"], "t": 27.3},
        {"q": "What is 2.04 ÷ 4?", "o": ["0.6", "0.51", "0.051", "5.1"], "a": 1, "why": "204 hundredths ÷ 4 is 51 hundredths: 2.04 ÷ 4 = 0.51.", "p": 13, "ex": [7, "Tenths or Hundredths? · p. 13"], "t": 27.3},
        {"q": "What is 0.72 ÷ 8?", "o": ["0.09", "9", "0.9", "0.009"], "a": 0, "why": "72 hundredths ÷ 8 is 9 hundredths: 0.72 ÷ 8 = 0.09.", "p": 13, "ex": [7, "Tenths or Hundredths? · p. 13"], "t": 27.3},
        {"q": "A street is 6.3 miles long. Workers partition it into 3 equal parts. How long is each part?", "o": ["0.21 mile", "21 miles", "3.3 miles", "2.1 miles"], "a": 3, "why": "63 tenths ÷ 3 is 21 tenths: 6.3 ÷ 3 = 2.1.", "p": 14, "ex": [5, "Share into 4 Equal Groups · p. 12"], "t": 8.1}
      ],
      [
        {"q": "The picture shows 2.4 in equal groups. Each color is one group. Which equation does it show?", "o": ["2.4 ÷ 4 = 0.6", "24 ÷ 4 = 6", "2.4 ÷ 4 = 6", "2.4 ÷ 6 = 0.6"], "a": 0, "why": "24 tenths are in 4 groups. Each group has 6 tenths: 2.4 ÷ 4 = 0.6.", "p": 13, "ex": [5, "Share into 4 Equal Groups · p. 12"], "t": 8.1, "img": "assets/8-3/q3-1.png"},
        {"q": "Six friends run a relay race of 3.12 miles. Each runs the same distance. Then one friend runs her part again. How far does she run in total?", "o": ["3.64 miles", "0.52 mile", "1.04 miles", "10.4 miles"], "a": 2, "why": "One part: 3.12 ÷ 6 = 0.52. Two parts: 0.52 × 2 = 1.04.", "p": 14, "ex": [9, "Relay Race · p. 14"], "t": 27.3},
        {"q": "Saffron has 6.5 cups of flour. She makes 5 equal batches. She sells 3 batches. How much flour is in the batches she has left?", "o": ["3.9 cups", "1.3 cups", "2 cups", "2.6 cups"], "a": 3, "why": "One batch: 6.5 ÷ 5 = 1.3. She has 2 batches left: 1.3 × 2 = 2.6.", "p": 14, "ex": [5, "Share into 4 Equal Groups · p. 12"], "t": 8.1},
        {"q": "A student says 2.04 ÷ 4 = 0.6, because 24 ÷ 4 = 6. What is the mistake?", "o": ["He should use 24 hundredths.", "He forgot the 0. 2.04 is 204 hundredths, not 24.", "There is no mistake.", "He should multiply, not divide."], "a": 1, "why": "2.04 is 204 hundredths. 204 ÷ 4 = 51, so the answer is 0.51.", "p": 13, "ex": [7, "Tenths or Hundredths? · p. 13"], "t": 27.3},
        {"q": "How does 72 ÷ 8 = 9 help you find 0.72 ÷ 8?", "o": ["0.72 is 72 tenths, so the answer is 9 tenths.", "It does not help.", "0.72 is 72 hundredths, so the answer is 9 hundredths.", "The answers are the same: 9."], "a": 2, "why": "72 hundredths ÷ 8 is 9 hundredths: 0.72 ÷ 8 = 0.09.", "p": 14, "ex": [7, "Tenths or Hundredths? · p. 13"], "t": 27.3}
      ]
    ] },
  { id: "8-4", unit: 8, week: 2, title: "Divide Decimals by Whole Numbers", pages: "15–18", published: true,
    ican: "I can use place value and equivalent representations to divide a decimal by a whole number.",
    video: "assets/8-4/video.mp4", poster: "assets/8-4/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/8-4/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/8-4/Lesson_8-4_Divide_Decimals_by_Whole_Numbers_Slides.pdf",
    words: [["Equivalent representation", "تمثيل مكافئ", "Another way to write the same value. 0.72 is 72 hundredths."], ["Place value", "القيمة المكانية", "The value of a digit because of its place."], ["Dividend", "المقسوم", "The number you divide. In 0.72 ÷ 3, it is 0.72."], ["Divisor", "المقسوم عليه", "The number you divide by. In 0.72 ÷ 3, it is 3."], ["Quotient", "ناتج القسمة", "The answer to a division problem."]],
    notes: ["Say the unit: 0.72 is 72 hundredths. 4.5 is 45 tenths.", "Divide: 72 hundredths ÷ 3 is 24 hundredths.", "Write the decimal: 24 hundredths is 0.24. So 0.72 ÷ 3 = 0.24.", "Watch the zeros: 3 hundredths is 0.03, not 0.3.", "Check: multiply back. 0.24 × 3 = 0.72"],
    quizzes: [
      [
        {"q": "Ashley cuts 0.72 meter of wood into 3 equal pieces. How long is each piece?", "o": ["2.4 meters", "0.69 meter", "0.24 meter", "0.024 meter"], "a": 2, "why": "72 hundredths ÷ 3 is 24 hundredths: 0.72 ÷ 3 = 0.24.", "p": 16, "ex": [4, "Use an Equivalent Representation · p. 16"], "t": 8.4},
        {"q": "Which is the same as 0.72?", "o": ["72 ones", "72 hundredths", "7 hundredths", "72 tenths"], "a": 1, "why": "0.72 has 2 decimal places, so it is 72 hundredths.", "p": 16, "ex": [5, "Say It with Units · p. 17"], "t": 8.4},
        {"q": "72 hundredths ÷ 3 is 24 hundredths. How do you write 24 hundredths?", "o": ["0.24", "24", "0.024", "2.4"], "a": 0, "why": "24 hundredths is 0.24.", "p": 16, "ex": [4, "Use an Equivalent Representation · p. 16"], "t": 8.4},
        {"q": "Amelia shares 3.10 cubic inches of soil equally into 5 pots. How much soil is in each pot?", "o": ["6.2 cubic inches", "1.5 cubic inches", "0.062 cubic inch", "0.62 cubic inch"], "a": 3, "why": "310 hundredths ÷ 5 is 62 hundredths: 3.10 ÷ 5 = 0.62.", "p": 16, "ex": [6, "Work Together · Soil · p. 16"], "t": 27.3},
        {"q": "How can you check that 0.72 ÷ 3 = 0.24?", "o": ["0.72 × 3 = 2.16", "0.24 × 3 = 0.72", "0.24 + 3 = 3.24", "0.72 − 3"], "a": 1, "why": "Multiplication undoes division: 0.24 × 3 = 0.72.", "p": 16, "ex": [4, "Use an Equivalent Representation · p. 16"], "t": 8.4}
      ],
      [
        {"q": "Which shows an equivalent representation of 0.36 ÷ 3?", "o": ["36 tenths ÷ 3", "36 ÷ 3", "36 hundredths ÷ 3", "0.36 ÷ 0.3"], "a": 2, "why": "0.36 is 36 hundredths.", "p": 17, "ex": [5, "Say It with Units · p. 17"], "t": 8.4},
        {"q": "What is 0.24 ÷ 8?", "o": ["3", "0.03", "0.003", "0.3"], "a": 1, "why": "24 hundredths ÷ 8 is 3 hundredths: 0.24 ÷ 8 = 0.03.", "p": 17, "ex": [7, "Watch the Zeros · p. 17"], "t": 42.0},
        {"q": "What is 2.25 ÷ 5?", "o": ["0.5", "0.045", "4.5", "0.45"], "a": 3, "why": "225 hundredths ÷ 5 is 45 hundredths: 2.25 ÷ 5 = 0.45.", "p": 17, "ex": [6, "Work Together · Soil · p. 16"], "t": 27.3},
        {"q": "What is 3.18 ÷ 3?", "o": ["1.06", "10.6", "1.6", "0.16"], "a": 0, "why": "318 hundredths ÷ 3 is 106 hundredths: 3.18 ÷ 3 = 1.06. Keep the 0.", "p": 17, "ex": [8, "Share the Cost · p. 18"], "t": 27.3},
        {"q": "Three friends split the cost of popcorn equally. The total is $6.12. How much does each person pay?", "o": ["$2.40", "$2.04", "$20.40", "$0.24"], "a": 1, "why": "612 hundredths ÷ 3 is 204 hundredths: 6.12 ÷ 3 = 2.04.", "p": 18, "ex": [8, "Share the Cost · p. 18"], "t": 27.3}
      ],
      [
        {"q": "0.24 ÷ 3 = 0.08. What is 0.24 ÷ 300?", "o": ["8", "0.0008", "0.8", "0.008"], "a": 1, "why": "300 is 100 times 3, so the quotient is 100 times smaller: 0.08 ÷ 100 = 0.0008.", "p": 18, "ex": [9, "A Division Pattern · p. 18"], "t": 42.0},
        {"q": "Saffron uses 4.5 cups of sugar for 5 equal batches of cookies. She wants to make 8 batches. How much sugar does she need?", "o": ["5.4 cups", "9 cups", "7.2 cups", "0.9 cup"], "a": 2, "why": "One batch: 4.5 ÷ 5 = 0.9. Eight batches: 0.9 × 8 = 7.2.", "p": 18, "ex": [6, "Work Together · Soil · p. 16"], "t": 27.3},
        {"q": "A student says 0.96 ÷ 6 = 1.6, because 96 ÷ 6 = 16. What is the mistake?", "o": ["96 ÷ 6 is not 16.", "16 is tenths, so the answer is 16.", "There is no mistake.", "16 is hundredths, so the answer is 0.16."], "a": 3, "why": "0.96 is 96 hundredths. 96 hundredths ÷ 6 is 16 hundredths: 0.96 ÷ 6 = 0.16.", "p": 17, "ex": [7, "Watch the Zeros · p. 17"], "t": 42.0},
        {"q": "Kylie cuts 0.64 meter of ribbon into 4 equal pieces. Then she cuts each piece in half. How long is each small piece?", "o": ["0.08 meter", "0.8 meter", "0.16 meter", "0.32 meter"], "a": 0, "why": "First cut: 0.64 ÷ 4 = 0.16. Cut in half: 0.16 ÷ 2 = 0.08.", "p": 18, "ex": [4, "Use an Equivalent Representation · p. 16"], "t": 8.4},
        {"q": "□ ÷ 4 = 1.13. What number goes in the box?", "o": ["0.2825", "4.52", "45.2", "5.13"], "a": 1, "why": "Work backward: 1.13 × 4 = 4.52.", "p": 17, "ex": [6, "Work Together · Soil · p. 16"], "t": 27.3}
      ]
    ] },
  { id: "8-5", unit: 8, week: 2, title: "Divide Whole Numbers by Decimals", pages: "19–22", published: true,
    ican: "I can use decimal grids, or an equivalent equation with a whole-number divisor, to solve a division equation.",
    video: "assets/8-5/video.mp4", poster: "assets/8-5/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/8-5/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/8-5/Lesson_8-5_Divide_Whole_Numbers_by_Decimals_Slides.pdf",
    words: [["Equivalent equation", "معادلة مكافئة", "A different equation with the same answer. 3 ÷ 0.25 and 300 ÷ 25"], ["Power of 10", "قوة العدد 10", "10, 100, 1,000 and so on."], ["Dividend", "المقسوم", "The number you divide. In 3 ÷ 0.25, it is 3."], ["Divisor", "المقسوم عليه", "The number you divide by. In 3 ÷ 0.25, it is 0.25."], ["Quotient", "ناتج القسمة", "The answer to a division problem."]],
    notes: ["Goal: make the divisor a whole number.", "Multiply BOTH numbers by the same power of 10. The quotient does not change.", "1 decimal place: use × 10. 9 ÷ 0.6 is 90 ÷ 6.", "2 decimal places: use × 100. 3 ÷ 0.25 is 300 ÷ 25.", "Check: If the divisor is less than 1, the quotient is greater than the dividend."],
    quizzes: [
      [
        {"q": "The grids show 3 wholes in groups of 25 hundredths. How many groups are there?", "o": ["12", "75", "3", "25"], "a": 0, "why": "Each whole has 4 groups of 25 hundredths. 3 × 4 = 12.", "p": 20, "ex": [4, "One Way · Use Decimal Grids · p. 20"], "t": 8.4, "img": "assets/8-5/q1-1.png"},
        {"q": "3 ÷ 0.25. Which equation is equivalent?", "o": ["30 ÷ 25", "300 ÷ 0.25", "300 ÷ 25", "3 ÷ 25"], "a": 2, "why": "Multiply both numbers by 100: 3 × 100 = 300 and 0.25 × 100 = 25.", "p": 20, "ex": [5, "Another Way · Multiply Both by 100 · p. 20"], "t": 19.3},
        {"q": "Anna has $3 in quarters ($0.25 each). How many quarters does she have?", "o": ["4", "75", "1.2", "12"], "a": 3, "why": "300 ÷ 25 = 12.", "p": 20, "ex": [5, "Another Way · Multiply Both by 100 · p. 20"], "t": 19.3},
        {"q": "A restaurant has 75 meters of foil. One sandwich uses 0.3 meter. How many sandwiches can they wrap?", "o": ["25", "250", "225", "2.5"], "a": 1, "why": "Multiply both by 10: 750 ÷ 3 = 250.", "p": 20, "ex": [6, "Work Together · Foil · p. 20"], "t": 35.9},
        {"q": "You multiply the dividend by 10. What must you do to the divisor?", "o": ["Multiply it by 10", "Keep it the same", "Divide it by 10", "Multiply it by 100"], "a": 0, "why": "Multiply BOTH numbers by the same power of 10. Then the quotient does not change.", "p": 20, "ex": [5, "Another Way · Multiply Both by 100 · p. 20"], "t": 19.3}
      ],
      [
        {"q": "What is 6 ÷ 0.2?", "o": ["0.3", "12", "3", "30"], "a": 3, "why": "Multiply both by 10: 60 ÷ 2 = 30.", "p": 21, "ex": [6, "Work Together · Foil · p. 20"], "t": 35.9},
        {"q": "What is 56 ÷ 3.5?", "o": ["1.6", "19.6", "16", "160"], "a": 2, "why": "Multiply both by 10: 560 ÷ 35 = 16.", "p": 21, "ex": [7, "× 10 or × 100? · p. 21"], "t": 35.9},
        {"q": "Darren has 9 liters of lemonade. He pours 0.3 liter into each glass. How many glasses can he fill?", "o": ["300", "30", "27", "3"], "a": 1, "why": "Multiply both by 10: 90 ÷ 3 = 30.", "p": 21, "ex": [6, "Work Together · Foil · p. 20"], "t": 35.9},
        {"q": "A store has 24 pounds of almonds. Each container holds 0.75 pound. How many containers can they fill?", "o": ["32", "320", "3.2", "18"], "a": 0, "why": "Multiply both by 100: 2,400 ÷ 75 = 32.", "p": 21, "ex": [7, "× 10 or × 100? · p. 21"], "t": 35.9},
        {"q": "Apples cost $1.25 for 1 pound. Melissa has $30. How many pounds can she buy?", "o": ["2.4", "240", "37.5", "24"], "a": 3, "why": "Multiply both by 100: 3,000 ÷ 125 = 24.", "p": 21, "ex": [5, "Another Way · Multiply Both by 100 · p. 20"], "t": 19.3}
      ],
      [
        {"q": "Mario says 28 ÷ 0.7 = 0.4. What is wrong?", "o": ["He should multiply. It is 19.6.", "He should divide 28 by 70. It is 0.4.", "0.7 is less than 1, so the quotient must be greater than 28. It is 40.", "Nothing is wrong."], "a": 2, "why": "Multiply both by 10: 280 ÷ 7 = 40.", "p": 22, "ex": [8, "Find the Mistake · p. 22"], "t": 19.3},
        {"q": "Without dividing, is 52 ÷ 1.04 less than or greater than 52? Why?", "o": ["Equal to 52", "Greater than 52, because 1.04 is a decimal", "Greater than 52, because 1.04 is greater than 1", "Less than 52, because 1.04 is greater than 1"], "a": 3, "why": "Dividing by a number greater than 1 makes the quotient less than the dividend: 5,200 ÷ 104 = 50.", "p": 22, "ex": [9, "Less Than or Greater Than? · p. 22"], "t": 50.8},
        {"q": "A car drove 104 miles in 1.6 hours at the same speed. How far will it go in 3 hours?", "o": ["190 miles", "195 miles", "65 miles", "312 miles"], "a": 1, "why": "Speed: 1,040 ÷ 16 = 65 miles in 1 hour. Then 65 × 3 = 195.", "p": 22, "ex": [6, "Work Together · Foil · p. 20"], "t": 35.9},
        {"q": "Darren has 18 liters of juice. He fills 20 cups with 0.3 liter each. Then he fills bottles with 0.75 liter each. How many bottles can he fill?", "o": ["16", "24", "60", "12"], "a": 0, "why": "Cups: 20 × 0.3 = 6 liters. Left: 18 − 6 = 12. Bottles: 1,200 ÷ 75 = 16.", "p": 21, "ex": [7, "× 10 or × 100? · p. 21"], "t": 35.9},
        {"q": "Which quotient is the greatest? Think first.", "o": ["12 ÷ 15", "12 ÷ 1.5", "12 ÷ 0.15", "12 ÷ 0.5"], "a": 2, "why": "The smallest divisor gives the greatest quotient: 1,200 ÷ 15 = 80.", "p": 22, "ex": [9, "Less Than or Greater Than? · p. 22"], "t": 50.8}
      ]
    ] },
  { id: "8-6", unit: 8, week: 3, title: "Divide Decimals by Decimals", pages: "23–26", published: true,
    ican: "I can write an equivalent equation with whole numbers to solve a division equation.",
    video: "assets/8-6/video.mp4", poster: "assets/8-6/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/8-6/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/8-6/Lesson_8-6_Divide_Decimals_by_Decimals_Slides.pdf",
    words: [["Equivalent equation", "معادلة مكافئة", "A different equation with the same answer."], ["Power of 10", "قوة العدد 10", "10, 100, 1,000 and so on."], ["Partial quotients", "نواتج قسمة جزئية", "Divide in easy parts. Then add the parts."], ["Divisor", "المقسوم عليه", "The number you divide by. In 199.5 ÷ 9.5, it is 9.5."], ["Area", "المساحة", "The space inside a shape. Length × width."]],
    notes: ["Look at the divisor: 1 decimal place, use × 10. 2 decimal places, use × 100.", "Multiply BOTH numbers. 199.5 ÷ 9.5 is the same as 1,995 ÷ 95.", "Partial quotients: divide in easy parts, then add. 20 + 1 = 21", "Check: multiply back. 21 × 9.5 = 199.5"],
    quizzes: [
      [
        {"q": "199.5 ÷ 9.5. You want whole numbers. What do you multiply both numbers by?", "o": ["9.5", "1", "10", "100"], "a": 2, "why": "9.5 and 199.5 have 1 decimal place, so multiply both by 10.", "p": 24, "ex": [4, "Make Whole Numbers · p. 24"], "t": 8.3},
        {"q": "Which equation is equivalent to 199.5 ÷ 9.5?", "o": ["1,995 ÷ 950", "199.5 ÷ 95", "1,995 ÷ 9.5", "1,995 ÷ 95"], "a": 3, "why": "Multiply BOTH numbers by 10: 199.5 × 10 = 1,995 and 9.5 × 10 = 95.", "p": 24, "ex": [4, "Make Whole Numbers · p. 24"], "t": 8.3},
        {"q": "The area model shows 1,995 ÷ 95 in parts. What is the quotient?", "o": ["21", "95", "201", "20"], "a": 0, "why": "Add the partial quotients: 20 + 1 = 21.", "p": 24, "ex": [5, "Use Partial Quotients · p. 24"], "t": 19.9, "img": "assets/8-6/q1-3.png"},
        {"q": "A playground has an area of 199.5 square meters. The width is 9.5 meters. What is the length?", "o": ["2.1 meters", "21 meters", "190 meters", "210 meters"], "a": 1, "why": "199.5 ÷ 9.5 is the same as 1,995 ÷ 95 = 21.", "p": 24, "ex": [5, "Use Partial Quotients · p. 24"], "t": 19.9},
        {"q": "Ms. Perez has 43.5 inches of lace. Each dress needs 8.7 inches. How many dresses can she make?", "o": ["35", "0.5", "50", "5"], "a": 3, "why": "Multiply both by 10: 435 ÷ 87 = 5.", "p": 24, "ex": [6, "Work Together · Dresses · p. 24"], "t": 37.0}
      ],
      [
        {"q": "What is 10.8 ÷ 1.2?", "o": ["9", "90", "9.6", "0.9"], "a": 0, "why": "Multiply both by 10: 108 ÷ 12 = 9.", "p": 25, "ex": [7, "× 10 or × 100? · p. 25"], "t": 48.7},
        {"q": "What is 5.18 ÷ 0.74?", "o": ["0.7", "70", "7", "4.44"], "a": 2, "why": "Multiply both by 100: 518 ÷ 74 = 7.", "p": 25, "ex": [7, "× 10 or × 100? · p. 25"], "t": 48.7},
        {"q": "How can a power of 10 help you solve 83.2 ÷ 2.6?", "o": ["Divide both by 10. Solve 8.32 ÷ 2.6.", "Multiply both by 100. Solve 832 ÷ 26.", "Multiply only 2.6 by 10. Solve 83.2 ÷ 26.", "Multiply both by 10. Solve 832 ÷ 26."], "a": 3, "why": "Multiply BOTH numbers by 10: 832 ÷ 26 = 32.", "p": 25, "ex": [4, "Make Whole Numbers · p. 24"], "t": 8.3},
        {"q": "Saffron has 0.76 kilogram of dough. Each roll uses 0.04 kilogram. How many rolls can she make?", "o": ["190", "19", "1.9", "72"], "a": 1, "why": "Multiply both by 100: 76 ÷ 4 = 19.", "p": 25, "ex": [8, "Dinner Rolls · p. 25"], "t": 48.7},
        {"q": "Sela bought 2.6 pounds of trail mix. She spent $15.60. How much does 1 pound cost?", "o": ["$6.25", "$5.50", "$6.00", "$5.00"], "a": 2, "why": "Multiply both by 10: 156 ÷ 26 = 6. One pound costs $6.00.", "p": 26, "ex": [6, "Work Together · Dresses · p. 24"], "t": 37.0}
      ],
      [
        {"q": "Coffee costs $9.90 per kilogram. Each bag holds 0.5 kilogram. A shop earns $702.90. How many bags did it sell?", "o": ["142", "71", "35.5", "1,420"], "a": 0, "why": "Kilograms: 702.9 ÷ 9.9 = 71. Bags: 71 ÷ 0.5 = 142.", "p": 26, "ex": [9, "Two Steps · Coffee Shop · p. 26"], "t": 19.9},
        {"q": "Jess has $13.85 in nickels ($0.05 each). She uses 100 nickels. How many nickels are left?", "o": ["17.7", "377", "277", "177"], "a": 3, "why": "Nickels: 13.85 ÷ 0.05 = 277. Left: 277 − 100 = 177.", "p": 26, "ex": [8, "Dinner Rolls · p. 25"], "t": 48.7},
        {"q": "A student solves 0.96 ÷ 0.8 as 96 ÷ 8 = 12. What is the mistake?", "o": ["He multiplied both by 100. The answer is 120.", "He multiplied 0.96 by 100 but 0.8 by 10. The answer is 1.2.", "There is no mistake.", "He should divide 8 by 96. The answer is 0.08."], "a": 1, "why": "Use the same power of 10 for both: 9.6 ÷ 8 = 1.2.", "p": 25, "ex": [7, "× 10 or × 100? · p. 25"], "t": 48.7},
        {"q": "Nina ran laps for 209.2 seconds. Each lap took 52.3 seconds. Each lap is 0.25 mile. How many miles did she run?", "o": ["16 miles", "0.4 mile", "1 mile", "4 miles"], "a": 2, "why": "Laps: 209.2 ÷ 52.3 = 4. Miles: 4 × 0.25 = 1.", "p": 26, "ex": [6, "Work Together · Dresses · p. 24"], "t": 37.0},
        {"q": "A rectangle has an area of 49.5 square meters. Its width is 4.5 meters. What is its perimeter?", "o": ["11 meters", "31 meters", "15.5 meters", "22 meters"], "a": 1, "why": "Length: 49.5 ÷ 4.5 = 11. Perimeter: 11 + 11 + 4.5 + 4.5 = 31.", "p": 25, "ex": [4, "Make Whole Numbers · p. 24"], "t": 8.3}
      ]
    ] },
  { id: "9-1", unit: 9, week: 3, title: "Estimating Sums and Differences of Fractions", pages: "37–40", published: true,
    ican: "I can use benchmark numbers to estimate sums and differences of fractions, and check if an answer is reasonable.",
    video: "assets/9-1/video.mp4", poster: "assets/9-1/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/9-1/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/9-1/Lesson_9-1_Estimating_Sums_and_Differences_of_Fractions_Slides.pdf",
    words: [["Benchmark number", "عدد مرجعي", "An easy number to compare with: 0, {1/2} or 1."], ["Estimate", "تقدير", "Find a number that is close to the exact answer."], ["Sum", "المجموع", "The answer when you add."], ["Difference", "الفرق", "The answer when you subtract."], ["Reasonable", "معقول", "The answer makes sense. It is close to the estimate."]],
    notes: ["Benchmark numbers: 0, {1/2} and 1.", "Estimate: change each fraction to a benchmark number. Then add or subtract.", "Both more than {1/2}? The sum is greater than 1.", "Both less than {1/2}? The sum is less than 1.", "Check: Is the answer close to the estimate?"],
    quizzes: [
      [
        {"q": "Which benchmark number is {7/8} closest to?", "o": ["1", "0", "{1/2}"], "a": 0, "why": "{7/8} is only {1/8} away from 1.", "p": 38, "ex": [4, "Benchmark Numbers · p. 38"], "t": 8.2, "img": "assets/9-1/q1-1.png"},
        {"q": "Ravi has {2/3} gallon and {7/8} gallon of paint. Use {1/2} and 1. About how much paint does he have?", "o": ["3 gallons", "1{1/2} gallons", "1 gallon", "{1/2} gallon"], "a": 1, "why": "{2/3} is close to {1/2} and {7/8} is close to 1. {1/2} + 1 = 1{1/2}.", "p": 38, "ex": [5, "Does Ravi Have Enough Paint? · p. 38"], "t": 18.1},
        {"q": "Which are benchmark numbers for fractions?", "o": ["0, {1/2} and 1", "{2/3}, {3/4} and {4/5}", "10, 100 and 1,000", "2, 4 and 6"], "a": 0, "why": "0, {1/2} and 1 are easy numbers to compare with.", "p": 38, "ex": [4, "Benchmark Numbers · p. 38"], "t": 8.2},
        {"q": "{1/2} + {1/3} = {5/6}. Is the answer reasonable?", "o": ["No. It should be greater than 1.", "Yes. It is greater than 1.", "Yes. {1/2} and almost {1/2} is a little less than 1.", "No. It should be close to 0."], "a": 2, "why": "{1/3} is less than {1/2}, so the sum is less than 1. {5/6} is less than 1.", "p": 38, "ex": [7, "Is It Reasonable? · p. 39"], "t": 45.0},
        {"q": "{2/3} − {1/6} = {1/2}. Is the answer reasonable?", "o": ["No. It should be 0.", "Yes. {1/6} is small, so the answer is a little less than {2/3}.", "No. It should be greater than 1.", "No. It should be greater than {2/3}."], "a": 1, "why": "{1/6} is close to 0. You take away a little, and {1/2} is a little less than {2/3}.", "p": 38, "ex": [7, "Is It Reasonable? · p. 39"], "t": 45.0}
      ],
      [
        {"q": "Is {3/4} + {2/3} greater than 1 or less than 1?", "o": ["Less than 1, because both are less than 1", "Less than 1, because both are less than {1/2}", "Equal to 1", "Greater than 1, because both are more than {1/2}"], "a": 3, "why": "{3/4} and {2/3} are both more than {1/2}, so the sum is greater than 1.", "p": 39, "ex": [6, "Greater Than 1 or Less Than 1? · p. 39"], "t": 31.1},
        {"q": "Is {3/5} + {1/4} greater than 1 or less than 1?", "o": ["Less than 1", "Equal to 1", "Greater than 1"], "a": 0, "why": "{3/5} is close to {1/2} and {1/4} is small. The sum is less than 1.", "p": 39, "ex": [6, "Greater Than 1 or Less Than 1? · p. 39"], "t": 31.1},
        {"q": "Which answer is NOT reasonable?", "o": ["{2/5} + {1/2} = {9/10}", "{7/10} − {2/5} = {3/10}", "{1/4} + {5/6} = {3/4}", "{1/2} + {1/3} = {5/6}"], "a": 2, "why": "{5/6} is close to 1. If you add {1/4}, the sum must be greater than 1, not {3/4}.", "p": 39, "ex": [7, "Is It Reasonable? · p. 39"], "t": 45.0},
        {"q": "Dan waters his plants with {2/3} cup of water on Monday and {2/3} cup on Friday. Does he use more than 1 cup?", "o": ["Yes, because {2/3} is more than 1", "Yes, because {2/3} is more than {1/2}", "No, because {2/3} is less than {1/2}", "No, because {2/3} is less than 1"], "a": 1, "why": "Two amounts that are both more than {1/2} make more than 1.", "p": 40, "ex": [6, "Greater Than 1 or Less Than 1? · p. 39"], "t": 31.1},
        {"q": "There is {7/8} gallon of milk. Zelda and her brother drink {1/3} gallon. About how much milk is left?", "o": ["About {1/2} gallon", "About 1{1/2} gallons", "About 0 gallons", "About 1 gallon"], "a": 0, "why": "{7/8} is close to 1 and {1/3} is close to {1/2}. 1 − {1/2} = {1/2}.", "p": 40, "ex": [8, "Estimate a Difference · p. 40"], "t": 57.0}
      ],
      [
        {"q": "Poppy's group cleans {2/5} of a park. Another group cleans {1/4}. About how much is left for a third group?", "o": ["Between {1/4} and {1/2} of the park", "Almost none of the park", "More than {1/2} of the park", "The whole park"], "a": 0, "why": "{2/5} + {1/4} is more than {1/2} but less than {3/4}. So the part left is between {1/4} and {1/2}.", "p": 40, "ex": [8, "Estimate a Difference · p. 40"], "t": 57.0},
        {"q": "A student says {3/4} − {3/8} = {2/3}. How do you know it is wrong, without subtracting?", "o": ["The difference must be greater than {3/4}", "{3/8} is close to {1/2}, so the difference must be much less than {3/4}", "{3/8} is close to 0, so the difference is {3/4}", "It is not wrong"], "a": 1, "why": "Take away about {1/2} from {3/4}. The answer is less than {1/2}, and {2/3} is too big.", "p": 39, "ex": [7, "Is It Reasonable? · p. 39"], "t": 45.0},
        {"q": "Use benchmark numbers. Which sum is closest to 2?", "o": ["{9/10} + {1/8}", "{4/9} + {5/8}", "{1/2} + {7/8}", "{9/10} + {7/8}"], "a": 3, "why": "{9/10} and {7/8} are both close to 1. 1 + 1 = 2.", "p": 40, "ex": [5, "Does Ravi Have Enough Paint? · p. 38"], "t": 18.1},
        {"q": "Estimate 2{7/8} + 1{4/9}. Use benchmark numbers greater than 1.", "o": ["3{1/2}", "3", "4{1/2}", "5{1/2}"], "a": 2, "why": "2{7/8} is close to 3. 1{4/9} is close to 1{1/2}. 3 + 1{1/2} = 4{1/2}.", "p": 40, "ex": [5, "Does Ravi Have Enough Paint? · p. 38"], "t": 18.1},
        {"q": "Salma has {5/6} m of ribbon. She uses {3/8} m for a gift and {1/10} m for a card. Is there enough left for a bow that needs {3/4} m?", "o": ["No. Nothing is left.", "Yes. About 1 m is left.", "Yes. About {3/4} m is left.", "No. Only about {1/2} m is left."], "a": 3, "why": "Use 1, {1/2} and 0. 1 − {1/2} − 0 = {1/2}. That is less than {3/4}.", "p": 40, "ex": [8, "Estimate a Difference · p. 40"], "t": 57.0}
      ]
    ] },
  { id: "9-2", unit: 9, week: 3, title: "Represent Addition of Fractions with Unlike Denominators", pages: "43–46", published: true,
    ican: "I can use a representation to add fractions with unlike denominators, and explain how.",
    video: "assets/9-2/video.mp4", poster: "assets/9-2/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/9-2/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/9-2/Lesson_9-2_Represent_Addition_of_Fractions_with_Unlike_Denominators_Slides.pdf",
    words: [["Unlike denominators", "مقامات مختلفة", "Denominators that are different. Example: {1/2} and {1/8}"], ["Like denominators", "مقامات متشابهة", "Denominators that are the same. Example: {4/8} and {1/8}"], ["Equivalent fractions", "كسور متكافئة", "Fractions with the same value. Example: {1/2} and {4/8}"], ["Numerator", "البسط", "The top number. It counts the parts."], ["Denominator", "المقام", "The bottom number. It names the size of the parts."]],
    notes: ["Rule: we can only add the same units.", "Step 1: find an equivalent fraction. {1/2} = {4/8}", "Step 2: add the numerators. Keep the denominator. {4/8} + {1/8} = {5/8}", "Do NOT add denominators. {1/2} + {1/8} is not {2/10}.", "Sometimes change both: {1/4} + {2/3} = {3/12} + {8/12}"],
    quizzes: [
      [
        {"q": "Why can't we add {1/2} + {1/8} right away?", "o": ["{1/8} is too small to add.", "The numerators are the same.", "The parts are different sizes.", "We can only add whole numbers."], "a": 2, "why": "Halves and eighths are different units. We need the same units to add.", "p": 44, "ex": [4, "Different Units · p. 44"], "t": 7.9, "img": "assets/9-2/q1-1.png"},
        {"q": "How many {1/8} tiles are as long as one {1/2} tile?", "o": ["4", "8", "6", "2"], "a": 0, "why": "{1/2} = {4/8}, so it is 4 tiles.", "p": 44, "ex": [5, "Find an Equivalent Fraction · p. 44"], "t": 17.3, "img": "assets/9-2/q1-2.png"},
        {"q": "What is {1/2} + {1/8}?", "o": ["{2/8}", "{2/10}", "{1/10}", "{5/8}"], "a": 3, "why": "{4/8} + {1/8} = {5/8}.", "p": 44, "ex": [6, "Add the Eighths · p. 44"], "t": 17.3},
        {"q": "Which equation uses like denominators for {1/4} + {2/3}?", "o": ["{3/7} + {2/7}", "{3/12} + {8/12}", "{1/4} + {2/4}", "{1/12} + {2/12}"], "a": 1, "why": "{1/4} = {3/12} and {2/3} = {8/12}.", "p": 44, "ex": [7, "Work Together · Change Both · p. 44"], "t": 28.7},
        {"q": "What is {1/4} + {2/3}?", "o": ["{3/12}", "{3/7}", "{10/12}", "{11/12}"], "a": 3, "why": "{3/12} + {8/12} = {11/12}.", "p": 44, "ex": [7, "Work Together · Change Both · p. 44"], "t": 28.7, "img": "assets/9-2/q1-5.png"}
      ],
      [
        {"q": "Which addends have like denominators and match {1/2} + {3/10}?", "o": ["{5/12} + {3/12}", "{2/10} + {3/10}", "{1/10} + {3/10}", "{5/10} + {3/10}"], "a": 3, "why": "{1/2} = {5/10}, so use {5/10} + {3/10}.", "p": 45, "ex": [5, "Find an Equivalent Fraction · p. 44"], "t": 17.3},
        {"q": "What is {4/9} + {1/3}?", "o": ["{5/12}", "{5/9}", "{7/9}", "{8/9}"], "a": 2, "why": "{1/3} = {3/9}. {4/9} + {3/9} = {7/9}.", "p": 45, "ex": [6, "Add the Eighths · p. 44"], "t": 17.3},
        {"q": "What is {2/5} + {7/10}?", "o": ["{11/10}", "{11/15}", "{9/10}", "{9/15}"], "a": 0, "why": "{2/5} = {4/10}. {4/10} + {7/10} = {11/10}.", "p": 45, "ex": [8, "A Sum Greater Than 1 · p. 45"], "t": 17.3},
        {"q": "Emily drinks {2/5} liter of water. Then she drinks {1/2} liter. How much does she drink in all?", "o": ["{3/7} liter", "{9/10} liter", "{7/10} liter", "{3/10} liter"], "a": 1, "why": "{4/10} + {5/10} = {9/10}.", "p": 46, "ex": [7, "Work Together · Change Both · p. 44"], "t": 28.7},
        {"q": "Zack has {2/3} pound of grapes. He buys {1/6} pound more. How many pounds does he have now?", "o": ["{5/6} pound", "{4/6} pound", "{3/6} pound", "{3/9} pound"], "a": 0, "why": "{2/3} = {4/6}. {4/6} + {1/6} = {5/6}.", "p": 46, "ex": [6, "Add the Eighths · p. 44"], "t": 17.3}
      ],
      [
        {"q": "Marnie and Amber walk {1/4} mile together. Then Marnie walks {3/8} mile and Amber walks {1/3} mile. Who walks farther in all?", "o": ["Amber, because {1/3} is more than {3/8}", "Amber, because {7/12} is more than {5/8}", "Marnie, because {5/8} is more than {7/12}", "They walk the same distance"], "a": 2, "why": "Marnie: {2/8} + {3/8} = {5/8}. Amber: {3/12} + {4/12} = {7/12}. {5/8} is {15/24} and {7/12} is {14/24}.", "p": 46, "ex": [9, "Two Walks · p. 46"], "t": 28.7},
        {"q": "Matias has {1/8} cup of almonds and {3/4} cup of cashews. How much more does he need to make 1 cup of nuts?", "o": ["{1/8} cup", "{7/8} cup", "{1/4} cup", "{3/8} cup"], "a": 0, "why": "He has {1/8} + {6/8} = {7/8}. He needs {1/8} more, because {7/8} + {1/8} = 1.", "p": 46, "ex": [6, "Add the Eighths · p. 44"], "t": 17.3},
        {"q": "A student says {1/2} + {2/3} = {3/5}. What is the best way to show it is wrong?", "o": ["It is not wrong.", "The sum should be less than {1/2}.", "{3/5} has an odd denominator.", "{3/5} is less than {2/3}, but the sum must be more."], "a": 3, "why": "When you add {1/2} to {2/3}, the sum is greater than {2/3}. The correct sum is {3/6} + {4/6} = {7/6}.", "p": 46, "ex": [4, "Different Units · p. 44"], "t": 7.9},
        {"q": "The tiles show two fractions added together. What is the sum?", "o": ["{10/12}", "{11/12}", "{4/12}", "{4/10}"], "a": 1, "why": "3 tiles of {1/4} is {9/12}. 1 tile of {1/6} is {2/12}. {9/12} + {2/12} = {11/12}.", "p": 45, "ex": [7, "Work Together · Change Both · p. 44"], "t": 28.7, "img": "assets/9-2/q3-4.png"},
        {"q": "□ + {1/4} = {7/8}. What fraction goes in the box?", "o": ["{5/8}", "{3/8}", "{6/4}", "{6/8}"], "a": 0, "why": "{1/4} = {2/8}. {5/8} + {2/8} = {7/8}.", "p": 45, "ex": [5, "Find an Equivalent Fraction · p. 44"], "t": 17.3}
      ]
    ] },
  { id: "9-3", unit: 9, week: 4, title: "Add Fractions with Unlike Denominators", pages: "47–50", published: true,
    ican: "I can add fractions with unlike denominators, and explain how.",
    video: "assets/9-3/video.mp4", poster: "assets/9-3/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/9-3/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/9-3/Lesson_9-3_Add_Fractions_with_Unlike_Denominators_Slides.pdf",
    words: [["Multiple", "مضاعف", "A number you say when you count by a number. Multiples of 6: 6, 12, 18"], ["Common multiple", "مضاعف مشترك", "A multiple of both numbers. 18 is a multiple of 6 and 9."], ["Like denominators", "مقامات متشابهة", "Denominators that are the same."], ["Equivalent fractions", "كسور متكافئة", "Fractions with the same value. {1/6} and {3/18}"], ["Addend", "مُضاف", "A number that you add."]],
    notes: ["Step 1: find a common multiple of the denominators.", "Step 2: write equivalent fractions. {1/6} = {3/18} and {4/9} = {8/18}", "Step 3: add the numerators. Keep the denominator. {3/18} + {8/18} = {11/18}", "Any common multiple works. A smaller one is easier.", "Simplify if you can: {9/12} = {3/4}. Divide both by 3."],
    quizzes: [
      [
        {"q": "Which number is a common multiple of 6 and 9?", "o": ["15", "18", "27", "12"], "a": 1, "why": "18 is 6 × 3 and 9 × 2.", "p": 48, "ex": [4, "Step 1 · Find a Common Multiple · p. 48"], "t": 7.4},
        {"q": "{1/6} = {□/18}. What is the missing numerator?", "o": ["3", "6", "1", "12"], "a": 0, "why": "6 × 3 = 18, so 1 × 3 = 3.", "p": 48, "ex": [5, "Step 2 · Write Equivalent Fractions · p. 48"], "t": 7.4},
        {"q": "What is {1/6} + {4/9}?", "o": ["{7/18}", "{5/18}", "{11/18}", "{5/15}"], "a": 2, "why": "{3/18} + {8/18} = {11/18}.", "p": 48, "ex": [6, "Step 3 · Add · p. 48"], "t": 7.4},
        {"q": "What is the first step to add {1/5} + {2/3}?", "o": ["Multiply 1 × 2", "Add 1 + 2", "Add 5 + 3", "Find a common multiple of 5 and 3"], "a": 3, "why": "The denominators are different. First find a common multiple, like 15.", "p": 48, "ex": [7, "Work Together · p. 48"], "t": 27.3},
        {"q": "What is {1/5} + {2/3}?", "o": ["{13/15}", "{3/15}", "{3/8}", "{11/15}"], "a": 0, "why": "{3/15} + {10/15} = {13/15}.", "p": 48, "ex": [7, "Work Together · p. 48"], "t": 27.3}
      ],
      [
        {"q": "Which multiple can you use as a like denominator to add {2/3} + {3/4}?", "o": ["6", "9", "8", "24"], "a": 3, "why": "24 is a multiple of 3 and a multiple of 4. (12 works, too.)", "p": 49, "ex": [4, "Step 1 · Find a Common Multiple · p. 48"], "t": 7.4},
        {"q": "What is {2/9} + {5/12}?", "o": ["{23/36}", "{7/36}", "{7/21}", "{19/36}"], "a": 0, "why": "{8/36} + {15/36} = {23/36}.", "p": 49, "ex": [6, "Step 3 · Add · p. 48"], "t": 7.4},
        {"q": "What is {5/8} + {3/10}?", "o": ["{8/18}", "{37/40}", "{33/40}", "{8/40}"], "a": 1, "why": "{25/40} + {12/40} = {37/40}.", "p": 49, "ex": [9, "Two Different Denominators · p. 50"], "t": 40.8},
        {"q": "Two pizzas are the same size. {1/8} of one pizza and {5/12} of the other pizza are left. What fraction of a whole pizza is left?", "o": ["{11/24}", "{6/20}", "{13/24}", "{6/24}"], "a": 2, "why": "{3/24} + {10/24} = {13/24}.", "p": 49, "ex": [6, "Step 3 · Add · p. 48"], "t": 7.4},
        {"q": "Oliver uses {1/6} gallon of water for his outdoor plants and {1/4} gallon for his indoor plants. How much water does he use in all?", "o": ["{5/12} gallon", "{2/12} gallon", "{7/12} gallon", "{2/10} gallon"], "a": 0, "why": "{2/12} + {3/12} = {5/12}.", "p": 50, "ex": [7, "Work Together · p. 48"], "t": 27.3}
      ],
      [
        {"q": "Mia adds {2/9} + {3/4}. She writes {4/18} + {12/18} = {16/18}. What is her mistake?", "o": ["She made no mistake.", "{3/4} is not {12/18}. 18 is not a multiple of 4.", "She should add the denominators.", "{2/9} is not {4/18}."], "a": 1, "why": "4 × 4 = 16, not 18. Use 36: {8/36} + {27/36} = {35/36}.", "p": 50, "ex": [8, "Find the Mistake · p. 50"], "t": 27.3},
        {"q": "Sara uses 80 to add {3/8} + {7/10}. Omar uses 40. Which sentence is true?", "o": ["Their sums are equal, because {86/80} = {43/40}.", "Only Omar is correct.", "Omar's sum is bigger, because 40 is smaller.", "Sara's sum is bigger, because 80 is bigger."], "a": 0, "why": "{30/80} + {56/80} = {86/80} and {15/40} + {28/40} = {43/40}. {86/80} = {43/40}.", "p": 50, "ex": [9, "Two Different Denominators · p. 50"], "t": 40.8},
        {"q": "Heather uses {2/3} foot of yarn. She adds another {1/12} foot. Which shows the total in simplest form?", "o": ["{1/4} foot", "{5/6} foot", "{3/15} foot", "{3/4} foot"], "a": 3, "why": "{8/12} + {1/12} = {9/12}. Divide both by 3: {9/12} = {3/4}.", "p": 50, "ex": [6, "Step 3 · Add · p. 48"], "t": 7.4},
        {"q": "Ali reads {1/6} of a book on Sunday, {1/4} on Monday and {1/3} on Tuesday. What fraction of the book is left?", "o": ["{10/13}", "{5/12}", "{1/4}", "{3/4}"], "a": 2, "why": "{2/12} + {3/12} + {4/12} = {9/12}, or {3/4}. Left: 1 − {3/4} = {1/4}.", "p": 50, "ex": [7, "Work Together · p. 48"], "t": 27.3},
        {"q": "{1/6} + {□/8} = {13/24}. What is the missing numerator?", "o": ["3", "5", "9", "1"], "a": 0, "why": "{1/6} = {4/24}. {13/24} − {4/24} = {9/24}, and {9/24} = {3/8}. So the numerator is 3.", "p": 49, "ex": [5, "Step 2 · Write Equivalent Fractions · p. 48"], "t": 7.4}
      ]
    ] },
  { id: "9-4", unit: 9, week: 4, title: "Represent Subtraction of Fractions with Unlike Denominators", pages: "51–54", published: true,
    ican: "I can use a representation to subtract fractions with unlike denominators, and explain how.",
    video: "assets/9-4/video.mp4", poster: "assets/9-4/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/9-4/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/9-4/Lesson_9-4_Represent_Subtraction_of_Fractions_with_Unlike_Denominators_Slides.pdf",
    words: [["Difference", "الفرق", "The answer when you subtract."], ["Equivalent fractions", "كسور متكافئة", "Fractions with the same value. {1/2} and {3/6}"], ["Like denominators", "مقامات متشابهة", "Denominators that are the same."], ["Denominator", "المقام", "The bottom number. It names the size of the parts."], ["Representation", "تمثيل", "A picture or model that shows the math."]],
    notes: ["Rule: we can only subtract the same units.", "Step 1: find equivalent fractions. {2/3} = {4/6} and {1/2} = {3/6}", "Step 2: subtract the numerators. Keep the denominator. {4/6} − {3/6} = {1/6}", "Tiles: line up the two fractions. The difference is the extra part.", "Check: add back. {1/6} + {3/6} = {4/6}"],
    quizzes: [
      [
        {"q": "Binta has a {2/3} yard board and a {1/2} yard board. Which denominator works for both fractions?", "o": ["6", "5", "3", "8"], "a": 0, "why": "6 is a multiple of 3 and 2. {2/3} = {4/6} and {1/2} = {3/6}.", "p": 52, "ex": [5, "Use Sixths on a Number Line · p. 52"], "t": 16.9},
        {"q": "{1/2} is the same as how many sixths?", "o": ["{2/6}", "{3/6}", "{1/6}", "{4/6}"], "a": 1, "why": "{1/2} = {3/6}.", "p": 52, "ex": [5, "Use Sixths on a Number Line · p. 52"], "t": 16.9},
        {"q": "What is {2/3} − {1/2}?", "o": ["{1/5}", "{1/1}", "{1/6}", "{1/3}"], "a": 2, "why": "{4/6} − {3/6} = {1/6}.", "p": 52, "ex": [6, "Subtract the Sixths · p. 52"], "t": 16.9},
        {"q": "What is {3/5} − {1/2}?", "o": ["{2/10}", "{3/10}", "{2/3}", "{1/10}"], "a": 3, "why": "{6/10} − {5/10} = {1/10}.", "p": 52, "ex": [7, "Work Together · Fraction Tiles · p. 52"], "t": 27.9, "img": "assets/9-4/q1-4.png"},
        {"q": "How is subtracting unlike fractions like adding unlike fractions?", "o": ["You turn the second fraction over.", "You subtract the denominators.", "You find like denominators first.", "You always get a whole number."], "a": 2, "why": "For both, change the fractions to the same units first.", "p": 52, "ex": [6, "Subtract the Sixths · p. 52"], "t": 16.9}
      ],
      [
        {"q": "The tiles show {5/8} and {1/2}. What is {5/8} − {1/2}?", "o": ["{4/6}", "{1/8}", "{4/8}", "{2/8}"], "a": 1, "why": "{1/2} = {4/8}. {5/8} − {4/8} = {1/8}.", "p": 53, "ex": [6, "Subtract the Sixths · p. 52"], "t": 16.9, "img": "assets/9-4/q2-1.png"},
        {"q": "Which equation uses like denominators for {5/6} − {1/4}?", "o": ["{10/12} − {4/12}", "{5/12} − {1/12}", "{5/10} − {1/10}", "{10/12} − {3/12}"], "a": 3, "why": "{5/6} = {10/12} and {1/4} = {3/12}.", "p": 53, "ex": [9, "How Much More? · p. 54"], "t": 27.9},
        {"q": "What is {4/5} − {1/2}?", "o": ["{3/5}", "{3/3}", "{3/10}", "{4/10}"], "a": 2, "why": "{8/10} − {5/10} = {3/10}.", "p": 53, "ex": [7, "Work Together · Fraction Tiles · p. 52"], "t": 27.9},
        {"q": "Zoe bought {9/10} pound of cherries. She ate {1/5} pound. How many pounds are left?", "o": ["{7/10} pound", "{8/10} pound", "{6/10} pound", "{8/5} pounds"], "a": 0, "why": "{1/5} = {2/10}. {9/10} − {2/10} = {7/10}.", "p": 54, "ex": [8, "Take Away Tiles · p. 53"], "t": 39.4},
        {"q": "A recipe needs {3/4} cup of flour. Saffron has only {1/3} cup. How much more does she need?", "o": ["{7/12} cup", "{5/12} cup", "{2/1} cups", "{2/12} cup"], "a": 1, "why": "{9/12} − {4/12} = {5/12}.", "p": 54, "ex": [9, "How Much More? · p. 54"], "t": 27.9}
      ],
      [
        {"q": "Victoria walked {5/6} mile. Miguel walked {3/4} mile. Who walked farther, and by how much?", "o": ["Victoria, by {2/12} mile", "Victoria, by {1/12} mile", "Miguel, by {1/12} mile", "Victoria, by {2/2} mile"], "a": 1, "why": "{5/6} = {10/12} and {3/4} = {9/12}. {10/12} − {9/12} = {1/12}.", "p": 54, "ex": [9, "How Much More? · p. 54"], "t": 27.9},
        {"q": "What is {11/12} − {1/3} − {1/6}?", "o": ["{5/12}", "{9/12}", "{7/12}", "{9/3}"], "a": 0, "why": "{11/12} − {4/12} − {2/12} = {5/12}.", "p": 54, "ex": [8, "Take Away Tiles · p. 53"], "t": 39.4},
        {"q": "The tiles show {11/12}. The red lines show the tiles taken away. Which equation matches?", "o": ["{9/12} − {1/6} = {7/12}", "{11/12} − {2/6} = {7/12}", "{11/12} − {1/6} = {9/12}", "{11/12} − {1/2} = {9/12}"], "a": 2, "why": "2 tiles of {1/12} are taken away. {2/12} = {1/6}. {11/12} − {2/12} = {9/12}.", "p": 53, "ex": [8, "Take Away Tiles · p. 53"], "t": 39.4, "img": "assets/9-4/q3-3.png"},
        {"q": "A student says {7/8} − {1/4} = {6/4}. How do you know it is wrong, without subtracting?", "o": ["It is not wrong.", "{6/4} has an even numerator.", "The answer should be 0.", "{6/4} is greater than {7/8}. A difference cannot be greater than the first number."], "a": 3, "why": "We take something away, so the answer must be less than {7/8}. The answer is {7/8} − {2/8} = {5/8}.", "p": 53, "ex": [8, "Take Away Tiles · p. 53"], "t": 39.4},
        {"q": "Noor has {3/4} m of red ribbon and {2/3} m of blue ribbon. She cuts the longer ribbon so both are equal. Then she cuts the extra piece in half. How long is each small piece?", "o": ["{1/6} m", "{1/24} m", "{5/12} m", "{1/12} m"], "a": 1, "why": "Extra: {9/12} − {8/12} = {1/12}. Half of {1/12} is {1/24}, because {1/24} + {1/24} = {1/12}.", "p": 54, "ex": [4, "How Much Will She Cut Off? · p. 52"], "t": 8.4}
      ]
    ] },
  { id: "9-5", unit: 9, week: 4, title: "Subtract Fractions with Unlike Denominators", pages: "55–58", published: true,
    ican: "I can subtract fractions with unlike denominators, and explain how.",
    video: "assets/9-5/video.mp4", poster: "assets/9-5/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/9-5/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/9-5/Lesson_9-5_Subtract_Fractions_with_Unlike_Denominators_Slides.pdf",
    words: [["Common multiple", "مضاعف مشترك", "A multiple of both numbers. 12 is a multiple of 4 and 3."], ["Like denominators", "مقامات متشابهة", "Denominators that are the same."], ["Equivalent fractions", "كسور متكافئة", "Fractions with the same value. {3/4} and {9/12}"], ["Difference", "الفرق", "The answer when you subtract."], ["Simplest form", "أبسط صورة", "A fraction you cannot divide any more. {22/30} = {11/15}"]],
    notes: ["Step 1: find a common multiple of the denominators.", "Step 2: write equivalent fractions. {3/4} = {9/12} and {1/3} = {4/12}", "Step 3: subtract the numerators. Keep the denominator. {9/12} − {4/12} = {5/12}", "Words for subtract: how much is left, how much farther, how much more.", "Check: add back. {5/12} + {4/12} = {9/12}"],
    quizzes: [
      [
        {"q": "Which number is a common multiple of 4 and 3?", "o": ["9", "12", "8", "7"], "a": 1, "why": "12 is 4 × 3, so it is a multiple of both.", "p": 56, "ex": [4, "Step 1 · Find a Common Multiple · p. 56"], "t": 7.8},
        {"q": "{3/4} = {□/12}. What is the missing numerator?", "o": ["9", "11", "4", "3"], "a": 0, "why": "4 × 3 = 12, so 3 × 3 = 9.", "p": 56, "ex": [5, "Step 2 · Write Equivalent Fractions · p. 56"], "t": 7.8},
        {"q": "Joana had {3/4} quart of juice. Now she has {1/3} quart left. How much did she use?", "o": ["{2/1} quarts", "{2/12} quart", "{5/12} quart", "{13/12} quarts"], "a": 2, "why": "{9/12} − {4/12} = {5/12}.", "p": 56, "ex": [6, "Step 3 · Subtract · p. 56"], "t": 7.8},
        {"q": "A trail is {7/8} mile long. Jodie has walked {1/2} mile. How much farther does she have to walk?", "o": ["{6/6} mile", "{6/8} mile", "{5/8} mile", "{3/8} mile"], "a": 3, "why": "{7/8} − {4/8} = {3/8}.", "p": 56, "ex": [7, "Work Together · Riverside Trail · p. 56"], "t": 28.1},
        {"q": "How can you check that {3/4} − {1/3} = {5/12}?", "o": ["Multiply {3/4} × {1/3}.", "Add {5/12} + {1/3}. You should get {3/4}.", "Add {3/4} + {1/3}. You should get {5/12}.", "Subtract {5/12} − {3/4}."], "a": 1, "why": "Addition undoes subtraction: {5/12} + {4/12} = {9/12}, and {9/12} = {3/4}.", "p": 56, "ex": [6, "Step 3 · Subtract · p. 56"], "t": 7.8}
      ],
      [
        {"q": "Which multiple can you use as a like denominator to subtract {7/8} − {1/3}?", "o": ["24", "12", "30", "16"], "a": 0, "why": "24 is a multiple of 8 and a multiple of 3.", "p": 57, "ex": [4, "Step 1 · Find a Common Multiple · p. 56"], "t": 7.8},
        {"q": "Which equation uses like denominators for {7/9} − {1/6}?", "o": ["{7/18} − {1/18}", "{14/18} − {2/18}", "{14/18} − {3/18}", "{7/15} − {1/15}"], "a": 2, "why": "{7/9} = {14/18} and {1/6} = {3/18}.", "p": 57, "ex": [5, "Step 2 · Write Equivalent Fractions · p. 56"], "t": 7.8},
        {"q": "What is {7/12} − {3/8}?", "o": ["{4/4}", "{5/24}", "{4/24}", "{7/24}"], "a": 1, "why": "{14/24} − {9/24} = {5/24}.", "p": 57, "ex": [6, "Step 3 · Subtract · p. 56"], "t": 7.8},
        {"q": "Miranda had {7/8} gallon of paint. Now {1/6} gallon is left. How much paint did she use?", "o": ["{6/2} gallons", "{25/24} gallons", "{6/24} gallon", "{17/24} gallon"], "a": 3, "why": "{21/24} − {4/24} = {17/24}.", "p": 57, "ex": [6, "Step 3 · Subtract · p. 56"], "t": 7.8},
        {"q": "Eddie had {3/4} quart of water. He drank {2/5} quart. How much does he have left?", "o": ["{1/20} quart", "{7/20} quart", "{1/1} quart", "{9/20} quart"], "a": 1, "why": "{15/20} − {8/20} = {7/20}.", "p": 58, "ex": [7, "Work Together · Riverside Trail · p. 56"], "t": 28.1}
      ],
      [
        {"q": "A path is {11/12} mile long. Alan walks {7/9} mile. Then he walks {1/18} mile more. How much farther does he have to walk?", "o": ["{7/36} mile", "{5/36} mile", "{1/12} mile", "{30/36} mile"], "a": 2, "why": "{33/36} − {28/36} − {2/36} = {3/36}, and {3/36} = {1/12}.", "p": 58, "ex": [8, "A Harder Pair · p. 58"], "t": 28.1},
        {"q": "Solve {9/10} − {1/6}. Ana uses 30. Ben uses 60. Which sentence is true?", "o": ["Ben's answer is two times Ana's answer.", "Only Ana is correct.", "Only Ben is correct.", "Both are correct. {22/30} = {44/60}"], "a": 3, "why": "{27/30} − {5/30} = {22/30} and {54/60} − {10/60} = {44/60}. These are equivalent: {22/30} = {44/60}.", "p": 58, "ex": [9, "Two Different Denominators · p. 58"], "t": 41.5},
        {"q": "A sandwich is {7/10} foot long. Isabel eats {5/8} foot. Her sister says, \"{2/2} foot is left.\" What did her sister do wrong?", "o": ["She subtracted the numerators and the denominators.", "She added the fractions.", "She used the denominator 40.", "She did nothing wrong."], "a": 0, "why": "Change to like denominators: {28/40} − {25/40} = {3/40}.", "p": 58, "ex": [8, "A Harder Pair · p. 58"], "t": 28.1},
        {"q": "{5/6} − □ = {1/4}. What fraction goes in the box?", "o": ["{4/12}", "{7/12}", "{13/12}", "{4/2}"], "a": 1, "why": "{10/12} − {7/12} = {3/12}, and {3/12} = {1/4}.", "p": 57, "ex": [6, "Step 3 · Subtract · p. 56"], "t": 7.8},
        {"q": "A tank is {7/8} full. Khalid uses {1/4} of a tank on Monday and {1/3} of a tank on Tuesday. How much of the tank is still full?", "o": ["{14/24}", "{11/24}", "{5/8}", "{7/24}"], "a": 3, "why": "{21/24} − {6/24} − {8/24} = {7/24}.", "p": 58, "ex": [9, "Two Different Denominators · p. 58"], "t": 41.5}
      ]
    ] },
  { id: "9-6", unit: 9, week: 5, title: "Add Mixed Numbers with Unlike Denominators", pages: "59–62", published: true,
    ican: "I can add mixed numbers with unlike denominators, and explain how.",
    video: "assets/9-6/video.mp4", poster: "assets/9-6/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/9-6/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/9-6/Lesson_9-6_Add_Mixed_Numbers_with_Unlike_Denominators_Slides.pdf",
    words: [["Mixed number", "عدد كسري", "A whole number and a fraction together. Example: 3{1/2}"], ["Equivalent fractions", "كسور متكافئة", "Fractions with the same value. {1/2} and {3/6}"], ["Like denominators", "مقامات متشابهة", "Denominators that are the same."], ["Sum", "المجموع", "The answer when you add."], ["Decompose", "تفكيك", "Break a number into parts. 3{1/2} is 3 and {1/2}."]],
    notes: ["Step 1: write the fractions with like denominators. 3{1/2} = 3{3/6} and 2{1/3} = 2{2/6}", "Step 2: add the fractions. {3/6} + {2/6} = {5/6}", "Step 3: add the whole numbers. 3 + 2 = 5. The sum is 5{5/6}.", "Fraction greater than 1? Rewrite it. 6{29/20} = 7{9/20}"],
    quizzes: [
      [
        {"q": "Lorenzo adds 3{1/2} + 2{1/3}. Which shows like denominators?", "o": ["3{3/6} + 2{2/6}", "3{1/5} + 2{1/5}", "3{1/6} + 2{1/6}", "3{2/6} + 2{3/6}"], "a": 0, "why": "{1/2} = {3/6} and {1/3} = {2/6}. The whole numbers stay the same.", "p": 60, "ex": [4, "Step 1 · Like Denominators · p. 60"], "t": 7.7},
        {"q": "What is 3{3/6} + 2{2/6}?", "o": ["5{1/6}", "6{5/6}", "5{5/6}", "5{5/12}"], "a": 2, "why": "{3/6} + {2/6} = {5/6} and 3 + 2 = 5. So 3{3/6} + 2{2/6} = 5{5/6}.", "p": 60, "ex": [5, "Step 2 · Add · p. 60"], "t": 7.7},
        {"q": "Lorenzo writes 3{1/2} as a fraction. Which fraction is correct?", "o": ["{4/2}", "{7/2}", "{6/2}", "{31/2}"], "a": 1, "why": "3 wholes are 6 halves. 6 + 1 = 7 halves, so 3{1/2} = {7/2}.", "p": 60, "ex": [6, "Work Together · Another Strategy · p. 60"], "t": 7.7},
        {"q": "Lorenzo adds {21/6} + {14/6} = {35/6}. Which mixed number is the same as {35/6}?", "o": ["3{5/6}", "5{1/6}", "6{5/6}", "5{5/6}"], "a": 3, "why": "5 wholes are 30 sixths. 5 sixths are left: {35/6} = 5{5/6}.", "p": 60, "ex": [6, "Work Together · Another Strategy · p. 60"], "t": 7.7},
        {"q": "When you add mixed numbers, what do you add?", "o": ["The fractions and the whole numbers", "Only the fractions", "Only the whole numbers", "The denominators"], "a": 0, "why": "Add the fractions. Then add the whole numbers.", "p": 60, "ex": [5, "Step 2 · Add · p. 60"], "t": 7.7}
      ],
      [
        {"q": "What is 3{3/10} + 4{2/5}?", "o": ["7{5/15}", "7{7/10}", "8{7/10}", "7{5/10}"], "a": 1, "why": "3{3/10} + 4{4/10} = 7{7/10}.", "p": 61, "ex": [5, "Step 2 · Add · p. 60"], "t": 7.7},
        {"q": "What is 1{3/4} + 5{1/6}?", "o": ["6{4/10}", "6{4/6}", "7{4/12}", "6{11/12}"], "a": 3, "why": "1{9/12} + 5{2/12} = 6{11/12}.", "p": 61, "ex": [5, "Step 2 · Add · p. 60"], "t": 7.7},
        {"q": "What is 6{3/8} + 2{1/6}?", "o": ["8{13/24}", "8{10/24}", "8{4/14}", "8{4/24}"], "a": 0, "why": "6{9/24} + 2{4/24} = 8{13/24}.", "p": 61, "ex": [7, "How Much Fruit? · p. 61"], "t": 27.1},
        {"q": "Jill buys 2{3/4} pounds of strawberries and 1{1/8} pounds of blueberries. How many pounds of fruit does she buy?", "o": ["3{4/8} pounds", "3{4/12} pounds", "3{7/8} pounds", "4{7/8} pounds"], "a": 2, "why": "2{6/8} + 1{1/8} = 3{7/8}.", "p": 61, "ex": [7, "How Much Fruit? · p. 61"], "t": 27.1},
        {"q": "Timothy rides 1{1/2} miles to school, 2{2/5} miles to his piano lesson and 2 miles home. How many miles does he ride in all?", "o": ["5{9/10} miles", "5{3/7} miles", "3{9/10} miles", "5{3/10} miles"], "a": 0, "why": "1{5/10} + 2{4/10} + 2 = 5{9/10}.", "p": 62, "ex": [7, "How Much Fruit? · p. 61"], "t": 27.1}
      ],
      [
        {"q": "What is 4{7/10} + 2{3/4}? Write the sum so the fraction is less than 1.", "o": ["6{9/20}", "6{10/14}", "7{29/20}", "7{9/20}"], "a": 3, "why": "4{14/20} + 2{15/20} = 6{29/20}. {29/20} is 1 whole and {9/20}, so it is 7{9/20}.", "p": 62, "ex": [8, "When the Fraction Is Greater Than 1 · p. 62"], "t": 39.7},
        {"q": "A chef uses 6{2/3} pounds of mushrooms on Saturday. On Sunday, she uses 1{3/8} pounds MORE than on Saturday. How many pounds does she use in all?", "o": ["7{5/11} pounds", "13{17/24} pounds", "14{17/24} pounds", "8{1/24} pounds"], "a": 2, "why": "Sunday: 6{16/24} + 1{9/24} = 8{1/24}. Both days: 6{16/24} + 8{1/24} = 14{17/24}.", "p": 62, "ex": [9, "Two Steps · The Chef · p. 62"], "t": 39.7},
        {"q": "A student says 5{1/3} + 4{2/5} = 9{3/8}. What is the mistake?", "o": ["He added the whole numbers. The sum is 20{3/8}.", "He added the denominators. The sum is 9{11/15}.", "There is no mistake.", "He should subtract. The answer is 1{1/15}."], "a": 1, "why": "Use fifteenths: 5{5/15} + 4{6/15} = 9{11/15}.", "p": 61, "ex": [4, "Step 1 · Like Denominators · p. 60"], "t": 7.7},
        {"q": "Marcus builds a snowman. The body is 3{2/3} feet tall. The head is 1{1/8} feet tall. He adds a hat that is {1/2} foot tall. How tall is it now?", "o": ["5{7/24} feet", "4{4/13} feet", "5{19/24} feet", "4{19/24} feet"], "a": 0, "why": "3{16/24} + 1{3/24} + {12/24} = 4{31/24}. That is 5{7/24}.", "p": 62, "ex": [8, "When the Fraction Is Greater Than 1 · p. 62"], "t": 39.7},
        {"q": "□ + 1{3/4} = 4{11/12}. What number goes in the box?", "o": ["2{1/6}", "3{1/6}", "6{2/3}", "3{8/8}"], "a": 1, "why": "1{3/4} = 1{9/12}. 4{11/12} − 1{9/12} = 3{2/12}, and 3{2/12} = 3{1/6}.", "p": 61, "ex": [7, "How Much Fruit? · p. 61"], "t": 27.1}
      ]
    ] },
  { id: "9-7", unit: 9, week: 5, title: "Subtract Mixed Numbers with Unlike Denominators", pages: "63–66", published: true,
    ican: "I can subtract mixed numbers with unlike denominators, and explain how.",
    video: "assets/9-7/video.mp4", poster: "assets/9-7/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/9-7/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/9-7/Lesson_9-7_Subtract_Mixed_Numbers_with_Unlike_Denominators_Slides.pdf",
    words: [["Mixed number", "عدد كسري", "A whole number and a fraction together. Example: 2{2/3}"], ["Equivalent fractions", "كسور متكافئة", "Fractions with the same value. {2/3} and {8/12}"], ["Like denominators", "مقامات متشابهة", "Denominators that are the same."], ["Difference", "الفرق", "The answer when you subtract."], ["How much longer?", "كم يزيد الطول؟", "These words tell you to subtract."]],
    notes: ["Step 1: write the fractions with like denominators. 2{2/3} = 2{8/12} and 1{1/4} = 1{3/12}", "Step 2: subtract the fractions. {8/12} − {3/12} = {5/12}", "Step 3: subtract the whole numbers. 2 − 1 = 1. The difference is 1{5/12}.", "Put the greater number first. Then subtract the smaller number.", "Check: add back. 1{5/12} + 1{3/12} = 2{8/12}"],
    quizzes: [
      [
        {"q": "Which shows 2{2/3} − 1{1/4} with like denominators?", "o": ["2{2/7} − 1{1/7}", "2{8/12} − 1{3/12}", "2{6/12} − 1{4/12}", "2{2/12} − 1{1/12}"], "a": 1, "why": "{2/3} = {8/12} and {1/4} = {3/12}.", "p": 64, "ex": [4, "Step 1 · Like Denominators · p. 64"], "t": 8.0},
        {"q": "Jorge's leash is 2{2/3} yards long. Magda's leash is 1{1/4} yards long. How much longer is Jorge's leash?", "o": ["1{5/12} yards", "1{5/24} yards", "1{1/12} yards", "3{11/12} yards"], "a": 0, "why": "2{8/12} − 1{3/12} = 1{5/12}.", "p": 64, "ex": [5, "Step 2 · Subtract · p. 64"], "t": 8.0},
        {"q": "Which fraction is the same as 2{2/3}?", "o": ["{22/3}", "{6/3}", "{8/3}", "{4/3}"], "a": 2, "why": "2 wholes are 6 thirds. 6 + 2 = 8 thirds, so 2{2/3} = {8/3}.", "p": 64, "ex": [6, "Another Way · Use Fractions · p. 64"], "t": 27.8},
        {"q": "{17/12} is the same as which mixed number?", "o": ["2{5/12}", "1{7/12}", "5{1/12}", "1{5/12}"], "a": 3, "why": "12 twelfths make 1 whole. 5 twelfths are left: {17/12} = 1{5/12}.", "p": 64, "ex": [6, "Another Way · Use Fractions · p. 64"], "t": 27.8},
        {"q": "Marcella walks 2{2/3} miles to the bookstore. Jacques walks 3{5/6} miles. How much farther does Jacques walk?", "o": ["1{1/6} miles", "6{3/6} miles", "1{3/6} miles", "1{3/3} miles"], "a": 0, "why": "3{5/6} − 2{4/6} = 1{1/6}.", "p": 64, "ex": [7, "Work Together · The Bookstore · p. 64"], "t": 46.5}
      ],
      [
        {"q": "What is 3{2/3} − 1{1/5}?", "o": ["2{1/15}", "2{1/5}", "2{7/15}", "2{1/3}"], "a": 2, "why": "3{10/15} − 1{3/15} = 2{7/15}.", "p": 65, "ex": [5, "Step 2 · Subtract · p. 64"], "t": 8.0},
        {"q": "What is 6{7/8} − 5{5/6}?", "o": ["1{4/24}", "1{2/24}", "1{5/24}", "1{1/24}"], "a": 3, "why": "6{21/24} − 5{20/24} = 1{1/24}.", "p": 65, "ex": [5, "Step 2 · Subtract · p. 64"], "t": 8.0},
        {"q": "What is 5{5/9} − 3{1/6}?", "o": ["2{7/18}", "8{13/18}", "2{4/18}", "2{4/3}"], "a": 0, "why": "5{10/18} − 3{3/18} = 2{7/18}.", "p": 65, "ex": [5, "Step 2 · Subtract · p. 64"], "t": 8.0},
        {"q": "Martin's house is 2{3/5} miles from school. He has walked 1{1/3} miles. How far does he have left to walk?", "o": ["3{14/15} miles", "1{4/15} miles", "1{2/2} miles", "1{2/15} miles"], "a": 1, "why": "2{9/15} − 1{5/15} = 1{4/15}.", "p": 65, "ex": [7, "Work Together · The Bookstore · p. 64"], "t": 46.5},
        {"q": "Mrs. Williams bought 5{1/2} gallons of apple juice. She used 3{1/3} gallons. How much is left?", "o": ["2{1/6} gallons", "8{5/6} gallons", "2{1/5} gallons", "2{5/6} gallons"], "a": 0, "why": "5{3/6} − 3{2/6} = 2{1/6}.", "p": 66, "ex": [7, "Work Together · The Bookstore · p. 64"], "t": 46.5}
      ],
      [
        {"q": "Brian solves 4{5/6} − 2{1/4} and gets {29/6} − {9/4} = {20/6}. What is his mistake?", "o": ["{9/4} is not equal to 2{1/4}.", "He made no mistake.", "He did not use like denominators.", "{29/6} is not equal to 4{5/6}."], "a": 2, "why": "Use twelfths: {58/12} − {27/12} = {31/12}.", "p": 66, "ex": [8, "Find the Mistake · p. 66"], "t": 27.8},
        {"q": "Two wood planks weigh 6{3/4} pounds together. One plank weighs 3{5/8} pounds. Which plank is heavier, and by how much?", "o": ["The first plank, by {1/2} pound", "The second plank, by {1/2} pound", "They weigh the same", "The first plank, by 3{1/8} pounds"], "a": 0, "why": "Second plank: 6{6/8} − 3{5/8} = 3{1/8}. Then 3{5/8} − 3{1/8} = {4/8}, and {4/8} = {1/2}.", "p": 66, "ex": [9, "Find the Missing Part · p. 66"], "t": 46.5},
        {"q": "Which problem has a difference less than 2{1/2}?", "o": ["4{5/6} − 2{1/6}", "5{3/4} − 3{1/2}", "5{3/4} − 3{1/8}", "6{4/5} − 4{1/10}"], "a": 1, "why": "5{3/4} − 3{2/4} = 2{1/4}, and 2{1/4} is less than 2{1/2}.", "p": 66, "ex": [5, "Step 2 · Subtract · p. 64"], "t": 8.0},
        {"q": "A rope is 7{5/6} m long. Hamad cuts off 2{1/4} m. Then he cuts off 1{1/3} m. How long is the rope now?", "o": ["3{7/12} m", "4{3/13} m", "5{7/12} m", "4{1/4} m"], "a": 3, "why": "7{10/12} − 2{3/12} = 5{7/12}. Then 5{7/12} − 1{4/12} = 4{3/12}, and 4{3/12} = 4{1/4}.", "p": 66, "ex": [9, "Find the Missing Part · p. 66"], "t": 46.5},
        {"q": "□ − 1{3/8} = 2{13/40}. What number goes in the box?", "o": ["1{7/10}", "{19/20}", "3{7/10}", "3{16/48}"], "a": 2, "why": "Add back: 2{13/40} + 1{15/40} = 3{28/40}, and 3{28/40} = 3{7/10}.", "p": 65, "ex": [9, "Find the Missing Part · p. 66"], "t": 46.5}
      ]
    ] },
  { id: "9-8", unit: 9, week: 5, title: "Add and Subtract Mixed Numbers with Regrouping", pages: "67–70", published: true,
    ican: "I can add and subtract mixed numbers with regrouping.",
    video: "assets/9-8/video.mp4", poster: "assets/9-8/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/9-8/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/9-8/Lesson_9-8_Add_and_Subtract_Mixed_Numbers_with_Regrouping_Slides.pdf",
    words: [["Regroup", "إعادة التجميع", "Change 1 whole into parts, or parts into 1 whole."], ["Mixed number", "عدد كسري", "A whole number and a fraction together. Example: 4{1/8}"], ["Decompose", "تفكيك", "Break a number into parts."], ["Equivalent fractions", "كسور متكافئة", "Fractions with the same value. {3/4} and {6/8}"], ["Whole", "واحد صحيح", "1 complete thing. 1 whole is {8/8}."]],
    notes: ["Look at the fractions first. Is the first fraction smaller? Then regroup.", "Regroup to subtract: take 1 whole. Write it as a fraction. 4{1/8} = 3{9/8}", "Subtract: 3{9/8} − 2{6/8} = 1{3/8}", "Regroup to add: a fraction greater than 1 makes a new whole. 7{7/6} = 8{1/6}", "Do NOT turn the fractions around. Always start with the top number."],
    quizzes: [
      [
        {"q": "Why do we regroup in 4{1/8} − 2{6/8}?", "o": ["4 is greater than 2", "{1/8} is less than {6/8}", "{1/8} is greater than {6/8}", "The denominators are different"], "a": 1, "why": "We cannot take 6 eighths from 1 eighth. We need more eighths.", "p": 68, "ex": [4, "Not Enough Eighths · p. 68"], "t": 20.9},
        {"q": "The bars show 4 wholes and {1/8}. One whole is cut into eighths. Which number is the same?", "o": ["4{9/8}", "3{1/8}", "3{8/8}", "3{9/8}"], "a": 3, "why": "{8/8} + {1/8} = {9/8}, and 3 wholes are left. So 4{1/8} = 3{9/8}.", "p": 68, "ex": [5, "Change 1 Whole into 8 Eighths · p. 68"], "t": 20.9, "img": "assets/9-8/q1-2.png"},
        {"q": "What is 4{1/8} − 2{3/4}?", "o": ["1{3/8}", "2{3/8}", "2{5/8}", "1{5/8}"], "a": 0, "why": "3{9/8} − 2{6/8} = 1{3/8}.", "p": 68, "ex": [6, "Now Subtract · p. 68"], "t": 20.9},
        {"q": "Gia and Oren sell 4{2/3} quarts of lemonade in the first hour and 3{1/2} quarts in the second hour. How many quarts do they sell in all?", "o": ["7{3/5} quarts", "8{7/6} quarts", "8{1/6} quarts", "7{1/6} quarts"], "a": 2, "why": "4{4/6} + 3{3/6} = 7{7/6}. Regroup: 7{7/6} = 8{1/6}.", "p": 68, "ex": [7, "Work Together · Regroup When You Add · p. 68"], "t": 33.5},
        {"q": "1 whole is the same as which fraction?", "o": ["{1/8}", "{8/8}", "{8/1}", "{9/8}"], "a": 1, "why": "8 eighths make 1 whole: {8/8} = 1.", "p": 68, "ex": [5, "Change 1 Whole into 8 Eighths · p. 68"], "t": 20.9}
      ],
      [
        {"q": "What is 5{2/5} − 3{2/3}?", "o": ["2{4/15}", "2{11/15}", "1{11/15}", "1{4/15}"], "a": 2, "why": "5{6/15} − 3{10/15}. Regroup: 4{21/15} − 3{10/15} = 1{11/15}.", "p": 69, "ex": [8, "How Much Is Left? · p. 69"], "t": 20.9},
        {"q": "What is 4{5/6} + 3{3/4}?", "o": ["8{7/12}", "7{8/10}", "8{8/12}", "7{7/12}"], "a": 0, "why": "4{10/12} + 3{9/12} = 7{19/12}. Regroup: 7{19/12} = 8{7/12}.", "p": 69, "ex": [7, "Work Together · Regroup When You Add · p. 68"], "t": 33.5},
        {"q": "What is 6{1/8} − 4{1/3}?", "o": ["1{5/24}", "1{19/24}", "2{5/24}", "2{19/24}"], "a": 1, "why": "6{3/24} − 4{8/24}. Regroup: 5{27/24} − 4{8/24} = 1{19/24}.", "p": 69, "ex": [6, "Now Subtract · p. 68"], "t": 20.9},
        {"q": "What is 2{7/8} + 1{1/2}?", "o": ["4{8/8}", "3{8/10}", "3{3/8}", "4{3/8}"], "a": 3, "why": "2{7/8} + 1{4/8} = 3{11/8}. Regroup: 3{11/8} = 4{3/8}.", "p": 69, "ex": [7, "Work Together · Regroup When You Add · p. 68"], "t": 33.5},
        {"q": "A chef has 5{1/4} pounds of almonds. He uses 3{7/10} pounds. How many pounds are left?", "o": ["1{9/20} pounds", "2{11/20} pounds", "1{11/20} pounds", "2{9/20} pounds"], "a": 2, "why": "5{5/20} − 3{14/20}. Regroup: 4{25/20} − 3{14/20} = 1{11/20}.", "p": 69, "ex": [8, "How Much Is Left? · p. 69"], "t": 20.9}
      ],
      [
        {"q": "Pearl solves 7{5/8} − 4{2/3}. She gets 3{1/24}. What is her mistake?", "o": ["She subtracted {16/24} − {15/24} and did not regroup. The answer is 2{23/24}.", "She should add. The answer is 12{7/24}.", "She made no mistake.", "She used the wrong denominator. The answer is 3{3/5}."], "a": 0, "why": "7{15/24} − 4{16/24}. Regroup: 6{39/24} − 4{16/24} = 2{23/24}.", "p": 70, "ex": [9, "Find the Mistake · p. 70"], "t": 20.9},
        {"q": "Trai picks 4{2/3} pounds of peaches. Sani picks 2{1/12} pounds. They want 20{3/4} pounds in all. They will each pick the same amount more. How much more should EACH person pick?", "o": ["6{3/4} pounds", "10{3/8} pounds", "7 pounds", "14 pounds"], "a": 2, "why": "Now: 4{8/12} + 2{1/12} = 6{9/12}. Left: 20{9/12} − 6{9/12} = 14. Each person: 14 ÷ 2 = 7.", "p": 70, "ex": [7, "Work Together · Regroup When You Add · p. 68"], "t": 33.5},
        {"q": "Andrea walks 2{5/6} miles to the store and 1{1/4} miles to the park. Her goal is 5 miles. How many more miles must she walk?", "o": ["1{11/12} miles", "{11/12} mile", "1{1/12} miles", "4{1/12} miles"], "a": 1, "why": "2{10/12} + 1{3/12} = 4{1/12}. Then 4{12/12} − 4{1/12} = {11/12}.", "p": 70, "ex": [8, "How Much Is Left? · p. 69"], "t": 20.9},
        {"q": "For which problem do you need to regroup?", "o": ["8{1/2} − 2{2/9}", "8{1/3} − 2{2/9}", "8{5/6} − 2{2/9}", "8{1/6} − 2{2/9}"], "a": 3, "why": "{1/6} = {3/18} and {2/9} = {4/18}. {3/18} is less than {4/18}, so you must regroup.", "p": 69, "ex": [4, "Not Enough Eighths · p. 68"], "t": 20.9},
        {"q": "□ − 2{3/4} = 1{5/8}. What number goes in the box?", "o": ["3{8/12}", "3{3/8}", "4{3/8}", "1{1/8}"], "a": 2, "why": "Add back: 1{5/8} + 2{6/8} = 3{11/8}, and 3{11/8} = 4{3/8}.", "p": 70, "ex": [7, "Work Together · Regroup When You Add · p. 68"], "t": 33.5}
      ]
    ] },
  { id: "9-9", unit: 9, week: 6, title: "Solve Problems Involving Fractions and Mixed Numbers", pages: "71–74", published: true,
    ican: "I can solve word problems with fractions and mixed numbers.",
    video: "assets/9-9/video.mp4", poster: "assets/9-9/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/9-9/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/9-9/Lesson_9-9_Solve_Problems_Involving_Fractions_and_Mixed_Numbers_Slides.pdf",
    words: [["Equation", "معادلة", "A math sentence with an equals sign."], ["Mixed number", "عدد كسري", "A whole number and a fraction together."], ["Regroup", "إعادة التجميع", "Change 1 whole into parts, or parts into 1 whole."], ["Altogether / in all", "المجموع الكلي", "These words often mean add."], ["Left / how much more", "الباقي / كم يزيد", "These words often mean subtract."]],
    notes: ["1. Read: What do I know? What do I need to find?", "2. Choose: \"in all\" or \"more than\": add. \"left\" or \"less than\": subtract.", "3. Solve: use like denominators. Regroup if you need to.", "Whole number? Regroup 1 whole. 5 = 4{4/4}", "4. Check: Is the answer close to your estimate?"],
    quizzes: [
      [
        {"q": "Myra ran 2{2/3} miles on Monday. On Thursday, she ran 1{5/6} miles MORE than on Monday. Which equation finds her miles on Thursday?", "o": ["2{2/3} × 1{5/6}", "2{2/3} + 1{5/6}", "1{5/6} − 2{2/3}", "2{2/3} − 1{5/6}"], "a": 1, "why": "\"More than\" means add.", "p": 72, "ex": [4, "Add or Subtract? · p. 72"], "t": 8.0},
        {"q": "Myra's sum is 3{9/6}. Which number is the same?", "o": ["4{3/6}", "4{9/6}", "12{1/6}", "3{3/6}"], "a": 0, "why": "{9/6} is 1 whole and {3/6}. So 3{9/6} = 4{3/6}.", "p": 72, "ex": [5, "One Way · Decompose to Add · p. 72"], "t": 8.0},
        {"q": "Myra ran 4{3/5} miles on Tuesday. On Friday, she ran 1{1/2} miles less. How far did she run on Friday?", "o": ["3{2/3} miles", "6{1/10} miles", "3{1/10} miles", "3{2/10} miles"], "a": 2, "why": "4{6/10} − 1{5/10} = 3{1/10}.", "p": 72, "ex": [6, "Another Way · Use Fractions · p. 72"], "t": 23.6},
        {"q": "How can you write 5 so that you can subtract 2{1/4}?", "o": ["5{1/4}", "4{1/4}", "5{4/4}", "4{4/4}"], "a": 3, "why": "Take 1 whole from 5 and write it as {4/4}: 5 = 4{4/4}.", "p": 72, "ex": [7, "Work Together · Subtract from a Whole Number · p. 72"], "t": 42.4},
        {"q": "Yin was at the park for 5 hours. She played soccer for 2{1/4} hours. How long did she NOT play soccer?", "o": ["3{1/4} hours", "3{3/4} hours", "2{3/4} hours", "7{1/4} hours"], "a": 2, "why": "4{4/4} − 2{1/4} = 2{3/4}.", "p": 72, "ex": [7, "Work Together · Subtract from a Whole Number · p. 72"], "t": 42.4}
      ],
      [
        {"q": "Jonah walks 2{7/8} miles on Monday and 1{2/3} miles on Tuesday. How many miles does he walk on both days?", "o": ["4{13/24} miles", "3{9/24} miles", "4{15/24} miles", "3{13/24} miles"], "a": 0, "why": "2{21/24} + 1{16/24} = 3{37/24}. Regroup: 3{37/24} = 4{13/24}.", "p": 73, "ex": [5, "One Way · Decompose to Add · p. 72"], "t": 8.0},
        {"q": "Kai has 4{2/5} ounces of juice in his cup. Martha pours in 5{7/10} ounces more. How many ounces are in his cup?", "o": ["9{1/10} ounces", "10{1/10} ounces", "10{9/10} ounces", "9{9/10} ounces"], "a": 1, "why": "4{4/10} + 5{7/10} = 9{11/10}. Regroup: 9{11/10} = 10{1/10}.", "p": 73, "ex": [5, "One Way · Decompose to Add · p. 72"], "t": 8.0},
        {"q": "Mark has 1{1/3} yards of wrapping paper. He uses {3/5} yard. How much does he have left?", "o": ["1{2/2} yards", "1{4/15} yards", "{14/15} yard", "{11/15} yard"], "a": 3, "why": "{20/15} − {9/15} = {11/15}.", "p": 73, "ex": [6, "Another Way · Use Fractions · p. 72"], "t": 23.6},
        {"q": "Aiyana buys 4{3/10} pounds of potatoes. She uses 2{3/4} pounds in a recipe. How many pounds does she have left?", "o": ["2{9/20} pounds", "7{1/20} pounds", "1{11/20} pounds", "2{11/20} pounds"], "a": 2, "why": "4{6/20} − 2{15/20}. Regroup: 3{26/20} − 2{15/20} = 1{11/20}.", "p": 73, "ex": [8, "Compare · Who Is Closer? · p. 73"], "t": 42.4},
        {"q": "Poppy's trash bag can hold up to 15 pounds. There are 10{5/8} pounds in the bag. How many more pounds can it hold?", "o": ["5{5/8} pounds", "4{3/8} pounds", "25{5/8} pounds", "5{3/8} pounds"], "a": 1, "why": "14{8/8} − 10{5/8} = 4{3/8}.", "p": 74, "ex": [9, "Is My Answer Reasonable? · p. 74"], "t": 42.4}
      ],
      [
        {"q": "Myra ran 2{2/3} miles on Monday. On Thursday, she ran 1{5/6} miles more than on Monday. How many miles did she run on Monday and Thursday together?", "o": ["7{1/2} miles", "6{1/6} miles", "4{1/2} miles", "7{1/6} miles"], "a": 3, "why": "Thursday: 2{4/6} + 1{5/6} = 4{3/6}. Together: 2{4/6} + 4{3/6} = 7{1/6}.", "p": 72, "ex": [5, "One Way · Decompose to Add · p. 72"], "t": 8.0},
        {"q": "Caleb lives 2{1/4} miles from the park. Andre lives 1{2/3} miles from the park. Both boys walk to the park and back home. How much farther does Caleb walk?", "o": ["1{7/12} miles", "{7/12} mile", "1{1/6} miles", "3{11/12} miles"], "a": 2, "why": "One way: 2{3/12} − 1{8/12} = {7/12}. Two ways: {7/12} + {7/12} = {14/12}, and {14/12} = 1{1/6}.", "p": 73, "ex": [8, "Compare · Who Is Closer? · p. 73"], "t": 42.4},
        {"q": "Rick was 54{5/6} inches tall. He grew 1{1/4} inches over the summer. His sister is 57 inches tall. How much taller is his sister now?", "o": ["{11/12} inch", "1{1/12} inches", "1{11/12} inches", "2{1/6} inches"], "a": 0, "why": "Rick: 54{10/12} + 1{3/12} = 56{1/12}. Sister: 56{12/12} − 56{1/12} = {11/12}.", "p": 74, "ex": [9, "Is My Answer Reasonable? · p. 74"], "t": 42.4},
        {"q": "Which problem has an answer that is a whole number?", "o": ["5 − 2{1/4}", "2{1/4} + 1{1/2} + {1/4}", "3{3/4} − 1{1/2}", "2{1/4} + 1{1/2}"], "a": 1, "why": "2{1/4} + 1{2/4} + {1/4} = 4. The others are 3{3/4}, 2{3/4} and 2{1/4}.", "p": 74, "ex": [4, "Add or Subtract? · p. 72"], "t": 8.0},
        {"q": "A student says 15 − 10{5/8} = 5{5/8}. How can an estimate show it is wrong?", "o": ["15 − 10 = 5, and 5{5/8} is less than 5.", "It is not wrong.", "15 − 11 = 4, and 5{5/8} is not close to 4.", "15 + 11 = 26, and 5{5/8} is too small."], "a": 2, "why": "10{5/8} is close to 11. 15 − 11 = 4. The correct answer is 14{8/8} − 10{5/8} = 4{3/8}.", "p": 74, "ex": [9, "Is My Answer Reasonable? · p. 74"], "t": 42.4}
      ]
    ] },
  { id: "10-1", unit: 10, week: 6, title: "Represent Multiplication of a Fraction by a Whole Number", pages: "83–86", published: true,
    ican: "I can use a representation to multiply a whole number by a fraction, and explain how.",
    video: "assets/10-1/video.mp4", poster: "assets/10-1/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/10-1/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/10-1/Lesson_10-1_Represent_Multiplication_of_a_Fraction_by_a_Whole_Number_Slides.pdf",
    words: [["Fraction model", "نموذج الكسر", "A picture that shows a fraction. Example: shaded bars"], ["Multiplication", "الضرب", "Equal groups put together. {3/4} × 5"], ["Partition", "تجزئة", "Cut into equal parts."], ["Product", "ناتج الضرب", "The answer when you multiply."], ["\"Of\"", "من", "{3/4} of 5 means {3/4} × 5."]],
    notes: ["\"Of\" means multiply. {3/4} of 5 is {3/4} × 5.", "Draw: 5 wholes. Cut each whole into 4 parts. Shade 3.", "Count: 3 × 5 = 15 shaded parts. Each part is {1/4}. So {15/4}.", "The denominator stays the same. The size of the parts does not change.", "Mixed number: {15/4} = 3{3/4}"],
    quizzes: [
      [
        {"q": "The bars show 5 wholes. {3/4} of each whole is shaded. Which multiplication is shown?", "o": ["{4/3} × 5", "{3/4} + 5", "{3/4} × 5", "{5/4} × 3"], "a": 2, "why": "There are 5 groups of {3/4}: {3/4} × 5 = {15/4}.", "p": 84, "ex": [4, "The Banner · p. 84"], "t": 8.7, "img": "assets/10-1/q1-1.png"},
        {"q": "How many fourths are shaded in {3/4} × 5?", "o": ["5", "15", "8", "20"], "a": 1, "why": "3 parts in each of 5 wholes: 3 × 5 = 15.", "p": 84, "ex": [5, "Count the Shaded Parts · p. 84"], "t": 8.7},
        {"q": "A banner is 5 feet long. Its width is {3/4} of its length. How wide is the banner?", "o": ["5{3/4} feet", "{15/20} foot", "4{1/4} feet", "3{3/4} feet"], "a": 3, "why": "{3/4} × 5 = {15/4}, and {15/4} = 3{3/4}.", "p": 84, "ex": [5, "Count the Shaded Parts · p. 84"], "t": 8.7},
        {"q": "What is {2/3} × 6?", "o": ["4", "{12/18}", "9", "{8/3}"], "a": 0, "why": "{2/3} × 6 = {12/3}, and {12/3} = 4.", "p": 84, "ex": [6, "Work Together · p. 84"], "t": 27.3, "img": "assets/10-1/q1-4.png"},
        {"q": "\"{3/4} of 5\" means which operation?", "o": ["Divide 5 ÷ {3/4}", "Add {3/4} + 5", "Subtract 5 − {3/4}", "Multiply {3/4} × 5"], "a": 3, "why": "\"Of\" means multiply.", "p": 84, "ex": [4, "The Banner · p. 84"], "t": 8.7}
      ],
      [
        {"q": "What is {3/5} × 4?", "o": ["{12/20}", "{7/5}", "{12/5}", "{3/20}"], "a": 2, "why": "3 × 4 = 12 fifths: {3/5} × 4 = {12/5}.", "p": 85, "ex": [5, "Count the Shaded Parts · p. 84"], "t": 8.7, "img": "assets/10-1/q2-1.png"},
        {"q": "What is {5/6} × 5?", "o": ["4{1/6}", "5{5/6}", "{25/30}", "1{4/6}"], "a": 0, "why": "{5/6} × 5 = {25/6}, and {25/6} = 4{1/6}.", "p": 85, "ex": [5, "Count the Shaded Parts · p. 84"], "t": 8.7},
        {"q": "Anna walked {5/8} of a 9-mile trail. How many miles did she walk?", "o": ["4{5/8} miles", "5{5/8} miles", "{45/72} mile", "9{5/8} miles"], "a": 1, "why": "{5/8} × 9 = {45/8}, and {45/8} = 5{5/8}.", "p": 85, "ex": [7, "A Fraction of a Distance · p. 85"], "t": 27.3},
        {"q": "George makes 6 loaves of bread. Each loaf uses {3/4} cup of zucchini. How many cups does he use?", "o": ["{18/24} cup", "{6/4} cups", "{9/4} cups", "{18/4} cups"], "a": 3, "why": "{3/4} × 6 = {18/4}.", "p": 85, "ex": [6, "Work Together · p. 84"], "t": 27.3},
        {"q": "The Johnson family ordered 6 pizzas. They ate {7/8} of each pizza. How much pizza did they eat in all?", "o": ["6{7/8} pizzas", "5{2/8} pizzas", "1{5/8} pizzas", "{42/48} pizza"], "a": 1, "why": "{7/8} × 6 = {42/8}, and {42/8} = 5{2/8}.", "p": 86, "ex": [7, "A Fraction of a Distance · p. 85"], "t": 27.3}
      ],
      [
        {"q": "Louise says {4/5} × 6 = {24/30}. What is her mistake?", "o": ["She made no mistake.", "She multiplied the denominator, too. It should be {24/5}.", "She should add. It should be {10/5}.", "She should multiply only the denominator. It should be {4/30}."], "a": 1, "why": "There are 24 parts, but each part is still {1/5}. {4/5} × 6 = {24/5}.", "p": 86, "ex": [8, "Find the Mistake · p. 86"], "t": 8.7},
        {"q": "Julio and Rafael share 12 markers. Julio takes {2/3} of them. Rafael takes {1/4} of them. How many markers are left?", "o": ["1", "11", "8", "3"], "a": 0, "why": "Julio: {2/3} × 12 = 8. Rafael: {1/4} × 12 = 3. Left: 12 − 8 − 3 = 1.", "p": 86, "ex": [9, "Two People Share · p. 86"], "t": 27.3},
        {"q": "A bracelet is 9 cm long. White beads cover {7/10} of it. How long is the part with NO white beads?", "o": ["{3/10} cm", "8{3/10} cm", "6{3/10} cm", "2{7/10} cm"], "a": 3, "why": "White: {7/10} × 9 = {63/10}. No white: {3/10} × 9 = {27/10}, and {27/10} = 2{7/10}.", "p": 86, "ex": [7, "A Fraction of a Distance · p. 85"], "t": 27.3},
        {"q": "Which product is a whole number?", "o": ["{3/8} × 12", "{3/8} × 6", "{3/8} × 16", "{3/8} × 10"], "a": 2, "why": "{3/8} × 16 = {48/8}, and {48/8} = 6.", "p": 86, "ex": [6, "Work Together · p. 84"], "t": 27.3},
        {"q": "{2/5} of a number is 6. What is the number?", "o": ["2{2/5}", "12", "30", "15"], "a": 3, "why": "{1/5} of the number is 3, so the number is 3 × 5 = 15. Check: {2/5} × 15 = {30/5}, and {30/5} = 6.", "p": 86, "ex": [9, "Two People Share · p. 86"], "t": 27.3}
      ]
    ] },
  { id: "10-2", unit: 10, week: 7, title: "Multiply a Fraction by a Whole Number", pages: "87–90", published: true,
    ican: "I can multiply a whole number by a fraction.",
    video: "assets/10-2/video.mp4", poster: "assets/10-2/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/10-2/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/10-2/Lesson_10-2_Multiply_a_Fraction_by_a_Whole_Number_Slides.pdf",
    words: [["Numerator", "البسط", "The top number. It counts the parts."], ["Denominator", "المقام", "The bottom number. It names the size of the parts."], ["Product", "ناتج الضرب", "The answer when you multiply."], ["Factor", "عامل", "A number that you multiply."], ["Mixed number", "عدد كسري", "A whole number and a fraction together."]],
    notes: ["Rule: multiply the numerator by the whole number. Keep the denominator.", "Example: {5/8} × 7 = {35/8}", "Mixed number: divide. 35 ÷ 8 is 4 with 3 left. So {35/8} = 4{3/8}.", "\"As much as\" and \"of\" mean multiply.", "Check: A fraction less than 1 makes the whole number smaller."],
    quizzes: [
      [
        {"q": "Judges ate {2/3} of 6 pies. How many pies did they eat?", "o": ["2", "4", "6", "9"], "a": 1, "why": "{2/3} × 6 = {12/3}, and {12/3} = 4.", "p": 88, "ex": [4, "The Baking Contest · p. 88"], "t": 8.6, "img": "assets/10-2/q1-1.png"},
        {"q": "To find {2/3} × 6, what do you multiply?", "o": ["2 × 6 and 3 × 6.", "2 × 3. Keep the 6.", "3 × 6. Keep the 2.", "2 × 6. Keep the 3."], "a": 3, "why": "Multiply the numerator by the whole number: 2 × 6 = 12. The denominator stays 3.", "p": 88, "ex": [5, "The Rule · p. 88"], "t": 8.6},
        {"q": "What is 12 × {1/3}?", "o": ["{12/36}", "36", "4", "{1/36}"], "a": 2, "why": "12 × {1/3} = {12/3}, and {12/3} = 4.", "p": 88, "ex": [5, "The Rule · p. 88"], "t": 8.6},
        {"q": "A swimmer swam {5/8} mile on each of 7 days. Which shows the total?", "o": ["{35/8} miles", "{35/56} mile", "{12/8} miles", "{5/56} mile"], "a": 0, "why": "5 × 7 = 35, so {5/8} × 7 = {35/8}.", "p": 88, "ex": [6, "Work Together · The Swimmer · p. 88"], "t": 22.1},
        {"q": "Which mixed number is the same as {35/8}?", "o": ["35{1/8}", "4{5/8}", "4{3/8}", "3{5/8}"], "a": 2, "why": "4 × 8 = 32 and 3 eighths are left: {35/8} = 4{3/8}.", "p": 88, "ex": [6, "Work Together · The Swimmer · p. 88"], "t": 22.1}
      ],
      [
        {"q": "What is {3/4} × 6?", "o": ["{9/4}", "{3/24}", "{18/4}", "{18/24}"], "a": 2, "why": "3 × 6 = 18. {3/4} × 6 = {18/4}.", "p": 89, "ex": [5, "The Rule · p. 88"], "t": 8.6},
        {"q": "What is {5/8} × 9?", "o": ["5{5/8}", "1{6/8}", "9{5/8}", "{45/72}"], "a": 0, "why": "{5/8} × 9 = {45/8}, and {45/8} = 5{5/8}.", "p": 89, "ex": [6, "Work Together · The Swimmer · p. 88"], "t": 22.1},
        {"q": "A bottle holds {2/12} gallon of water. How much water is in 18 bottles?", "o": ["{20/12} gallons", "3 gallons", "{36/216} gallon", "18{2/12} gallons"], "a": 1, "why": "{2/12} × 18 = {36/12}, and {36/12} = 3.", "p": 89, "ex": [4, "The Baking Contest · p. 88"], "t": 8.6},
        {"q": "A male seal weighs 3 tons. A female seal weighs {3/4} as much. What is the weight of the female seal?", "o": ["3{3/4} tons", "{9/12} ton", "4 tons", "2{1/4} tons"], "a": 3, "why": "{3/4} × 3 = {9/4}, and {9/4} = 2{1/4}.", "p": 89, "ex": [7, "As Much As · p. 89"], "t": 22.1},
        {"q": "Timora is at school for 7 hours each day. She spends {4/5} of the day in class. How many hours is she in class?", "o": ["4{1/5} hours", "5{3/5} hours", "4 hours", "7{4/5} hours"], "a": 1, "why": "{4/5} × 7 = {28/5}, and {28/5} = 5{3/5}.", "p": 90, "ex": [7, "As Much As · p. 89"], "t": 22.1}
      ],
      [
        {"q": "Rafael plants vegetables in {4/5} of his garden. The garden is 15 square meters. What area is NOT planted with vegetables?", "o": ["3 square meters", "12 square meters", "14{1/5} square meters", "9 square meters"], "a": 0, "why": "Planted: {4/5} × 15 = 12. Not planted: 15 − 12 = 3.", "p": 90, "ex": [8, "The Part That Is NOT Used · p. 90"], "t": 22.1},
        {"q": "You multiply a fraction between 0 and 1 by a whole number greater than 1. Which sentence is always true?", "o": ["The product is greater than the whole number.", "The product is greater than the fraction and less than the whole number.", "The product is always a whole number.", "The product is less than the fraction."], "a": 1, "why": "Example: {3/4} × 6 = 4{1/2}. It is more than {3/4} and less than 6.", "p": 90, "ex": [9, "Is the Product Bigger? · p. 90"], "t": 8.6},
        {"q": "Bea has 14 inches of ribbon. She uses {5/6} of it to wrap a present. How much ribbon is left?", "o": ["13{1/6} inches", "11{2/3} inches", "2{1/3} inches", "2{2/3} inches"], "a": 2, "why": "Left: {1/6} × 14 = {14/6}, and {14/6} = 2{1/3}.", "p": 90, "ex": [8, "The Part That Is NOT Used · p. 90"], "t": 22.1},
        {"q": "Arabella flies her drone {3/8} mile every day for 7 days. Omar flies his drone {5/8} mile every day for 4 days. Who flies farther, and by how much?", "o": ["They fly the same distance", "Omar, by {1/8} mile", "Omar, by {2/8} mile", "Arabella, by {1/8} mile"], "a": 3, "why": "Arabella: {3/8} × 7 = {21/8}. Omar: {5/8} × 4 = {20/8}. {21/8} − {20/8} = {1/8}.", "p": 89, "ex": [6, "Work Together · The Swimmer · p. 88"], "t": 22.1},
        {"q": "{3/□} × 8 = 6. What number goes in the box?", "o": ["2", "24", "4", "8"], "a": 2, "why": "3 × 8 = 24. 24 ÷ 4 = 6, so the denominator is 4: {3/4} × 8 = {24/4}, and {24/4} = 6.", "p": 90, "ex": [5, "The Rule · p. 88"], "t": 8.6}
      ]
    ] },
  { id: "10-3", unit: 10, week: 7, title: "Represent Multiplication of a Fraction by a Fraction", pages: "93–96", published: true,
    ican: "I can use a representation to multiply a fraction by a fraction, and explain how.",
    video: "assets/10-3/video.mp4", poster: "assets/10-3/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/10-3/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/10-3/Lesson_10-3_Represent_Multiplication_of_a_Fraction_by_a_Fraction_Slides.pdf",
    words: [["Fraction model", "نموذج الكسر", "A picture that shows a fraction."], ["Partition", "تجزئة", "Cut into equal parts."], ["Product", "ناتج الضرب", "The answer when you multiply."], ["Overlap", "تداخل", "The part that is shaded two times."], ["\"{3/4} of {2/3}\"", "ثلاثة أرباع الثلثين", "A part of a part. It means {3/4} × {2/3}."]],
    notes: ["\"Of\" means multiply. {3/4} of {2/3} is {3/4} × {2/3}.", "Draw: shade one fraction in columns. Shade the other fraction in rows.", "Numerator: count the parts that are shaded two times.", "Denominator: count ALL the equal parts.", "Two fractions less than 1? The product is less than both of them."],
    quizzes: [
      [
        {"q": "{2/3} of a garden has flowers. {3/4} of that part has sunflowers. Which equation fits?", "o": ["{2/3} − {3/4}", "{3/4} ÷ {2/3}", "{3/4} + {2/3}", "{3/4} × {2/3}"], "a": 3, "why": "\"{3/4} of {2/3}\" means multiply.", "p": 94, "ex": [4, "Step 1 · Shade {2/3} · p. 94"], "t": 8.5},
        {"q": "Look at the model. How many parts are shaded two times (green)?", "o": ["3", "6", "12", "2"], "a": 1, "why": "2 columns × 3 rows = 6 parts.", "p": 94, "ex": [5, "Step 2 · Shade {3/4} the Other Way · p. 94"], "t": 18.0, "img": "assets/10-3/q1-2.png"},
        {"q": "What is {3/4} × {2/3}?", "o": ["{6/12}", "{6/7}", "{5/12}", "{5/7}"], "a": 0, "why": "6 green parts of 12 equal parts: {3/4} × {2/3} = {6/12}.", "p": 94, "ex": [5, "Step 2 · Shade {3/4} the Other Way · p. 94"], "t": 18.0},
        {"q": "Which multiplication does the model show?", "o": ["{1/4} × {1/3}", "{1/3} × {1/4}", "{1/3} × {3/4}", "{2/3} × {3/4}"], "a": 2, "why": "{3/4} of the columns and {1/3} of the rows are shaded: {1/3} × {3/4} = {3/12}.", "p": 94, "ex": [6, "Work Together · p. 94"], "t": 18.0, "img": "assets/10-3/q1-4.png"},
        {"q": "In the model, what does the denominator of the product tell you?", "o": ["How many equal parts are in the whole", "How many parts are green", "How many columns are shaded", "How many rows are shaded"], "a": 0, "why": "The denominator counts ALL the equal parts in the whole.", "p": 94, "ex": [5, "Step 2 · Shade {3/4} the Other Way · p. 94"], "t": 18.0}
      ],
      [
        {"q": "What is {1/2} × {1/2}?", "o": ["{1/4}", "{2/4}", "1", "{1/6}"], "a": 0, "why": "1 of 4 parts is shaded two times: {1/2} × {1/2} = {1/4}.", "p": 95, "ex": [7, "Half of a Half · p. 95"], "t": 30.5, "img": "assets/10-3/q2-1.png"},
        {"q": "What is {3/4} × {3/5}?", "o": ["{6/20}", "{6/9}", "{9/20}", "{9/9}"], "a": 2, "why": "3 × 3 = 9 green parts and 4 × 5 = 20 parts in all: {9/20}.", "p": 95, "ex": [5, "Step 2 · Shade {3/4} the Other Way · p. 94"], "t": 18.0},
        {"q": "What is {7/8} × {1/3}?", "o": ["{7/11}", "{8/11}", "{8/24}", "{7/24}"], "a": 3, "why": "7 green parts of 24 equal parts: {7/24}.", "p": 95, "ex": [6, "Work Together · p. 94"], "t": 18.0},
        {"q": "{2/3} of a garden is for vegetables. Matias plants potatoes in {3/8} of the vegetable part. What fraction of the whole garden has potatoes?", "o": ["{6/11}", "{6/24}", "{5/24}", "{5/11}"], "a": 1, "why": "{3/8} × {2/3} = {6/24}.", "p": 95, "ex": [8, "A Part of a Part · p. 95"], "t": 18.0, "img": "assets/10-3/q2-4.png"},
        {"q": "A recipe needs {3/4} cup of walnuts. Kevin makes {1/2} of the recipe. How many cups of walnuts does he use?", "o": ["{1/4} cup", "{1/8} cup", "{3/8} cup", "{4/6} cup"], "a": 2, "why": "{1/2} × {3/4} = {3/8}.", "p": 96, "ex": [7, "Half of a Half · p. 95"], "t": 30.5}
      ],
      [
        {"q": "Without multiplying, is {3/9} × {4/7} equal to {1/3} × {4/7}?", "o": ["Yes, because {3/9} = {1/3}", "No, because 9 is greater than 3", "No, because 3 is greater than 1", "Yes, because all the fractions are less than 1"], "a": 0, "why": "{3/9} = {1/3}, so both products are the same amount of {4/7}.", "p": 96, "ex": [9, "Equivalent Factors · p. 96"], "t": 30.5},
        {"q": "Jordan saves {2/3} of his money. He spends {3/5} of his SAVINGS on shoes. What fraction of his money is still in his savings?", "o": ["{6/15}", "{4/15}", "{1/15}", "{1/3}"], "a": 1, "why": "He keeps {2/5} of his savings: {2/5} × {2/3} = {4/15}.", "p": 96, "ex": [8, "A Part of a Part · p. 95"], "t": 18.0},
        {"q": "A student says {5/6} × {3/5} must be greater than {5/6}, because multiplying makes numbers bigger. How do you respond?", "o": ["Yes. 15 is greater than 5.", "Yes. Multiplying always makes numbers bigger.", "No. {3/5} of {5/6} is only a part of {5/6}, so it is less.", "No. The product is equal to {5/6}."], "a": 2, "why": "{5/6} × {3/5} = {15/30}, and {15/30} = {1/2}. That is less than {5/6}.", "p": 95, "ex": [9, "Equivalent Factors · p. 96"], "t": 30.5},
        {"q": "The model shows {3/5} × {3/4}. How many parts are NOT green?", "o": ["8", "20", "9", "11"], "a": 3, "why": "All parts: 5 × 4 = 20. Green parts: 3 × 3 = 9. Not green: 20 − 9 = 11.", "p": 95, "ex": [8, "A Part of a Part · p. 95"], "t": 18.0, "img": "assets/10-3/q3-4.png"},
        {"q": "Hazel travels {5/8} mile to school. She runs {2/5} of the way and walks the rest. How far does she WALK?", "o": ["{3/5} mile", "{1/4} mile", "{3/8} mile", "{1/8} mile"], "a": 2, "why": "She walks {3/5} of {5/8}: {3/5} × {5/8} = {15/40}, and {15/40} = {3/8}.", "p": 95, "ex": [8, "A Part of a Part · p. 95"], "t": 18.0}
      ]
    ] },
  { id: "10-4", unit: 10, week: 8, title: "Multiply a Fraction by a Fraction", pages: "97–100", published: true,
    ican: "I can multiply a fraction by a fraction.",
    video: "assets/10-4/video.mp4", poster: "assets/10-4/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/10-4/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/10-4/Lesson_10-4_Multiply_a_Fraction_by_a_Fraction_Slides.pdf",
    words: [["Numerator", "البسط", "The top number of a fraction."], ["Denominator", "المقام", "The bottom number of a fraction."], ["Product", "ناتج الضرب", "The answer when you multiply."], ["Factor", "عامل", "A number that you multiply."], ["Simplest form", "أبسط صورة", "A fraction you cannot divide any more. {2/6} = {1/3}"]],
    notes: ["Rule: multiply the numerators. Then multiply the denominators.", "Example: {1/4} × {2/3} = {2/12}", "Simplify: divide the top and the bottom by the same number. {2/12} = {1/6}", "You do NOT need like denominators to multiply. That is only for + and −.", "Order: {7/8} × {3/10} and {3/8} × {7/10} are equal."],
    quizzes: [
      [
        {"q": "Sol has {2/3} of a piece of toast. He eats {1/4} of it. What fraction of the whole piece does he eat?", "o": ["{2/12}", "{2/7}", "{3/7}", "{3/12}"], "a": 0, "why": "{1/4} × {2/3} = {2/12}.", "p": 98, "ex": [4, "Multiply Straight Across · p. 98"], "t": 7.8},
        {"q": "How do you multiply two fractions?", "o": ["Add the numerators. Add the denominators.", "Multiply the numerators. Keep one denominator.", "Multiply the numerators. Multiply the denominators.", "Find like denominators. Add the numerators."], "a": 2, "why": "Multiply straight across: top × top and bottom × bottom.", "p": 98, "ex": [4, "Multiply Straight Across · p. 98"], "t": 7.8},
        {"q": "Which multiplication does the model show?", "o": ["{3/4} × {2/3}", "{1/4} × {2/3}", "{1/2} × {2/3}", "{1/4} × {1/3}"], "a": 1, "why": "{2/3} of the columns and {1/4} of the rows are shaded: {1/4} × {2/3} = {2/12}.", "p": 98, "ex": [5, "Why Does It Work? · p. 98"], "t": 7.8, "img": "assets/10-4/q1-3.png"},
        {"q": "Ewan colored {5/6} of a paper. {1/4} of the colored part is purple. What fraction of the paper is purple?", "o": ["{6/10}", "{5/10}", "{6/24}", "{5/24}"], "a": 3, "why": "{1/4} × {5/6} = {5/24}.", "p": 98, "ex": [6, "Work Together · The Painted Paper · p. 98"], "t": 22.1},
        {"q": "Do you need like denominators to multiply {1/4} × {2/3}?", "o": ["Yes, use 12", "Yes, use 7", "No"], "a": 2, "why": "Like denominators are only for adding and subtracting.", "p": 98, "ex": [4, "Multiply Straight Across · p. 98"], "t": 7.8}
      ],
      [
        {"q": "What is {2/3} × {7/8}?", "o": ["{9/11}", "{14/24}", "{14/11}", "{9/24}"], "a": 1, "why": "2 × 7 = 14 and 3 × 8 = 24, so the product is {14/24}.", "p": 99, "ex": [4, "Multiply Straight Across · p. 98"], "t": 7.8},
        {"q": "What is {3/7} × {4/5}?", "o": ["{12/12}", "{7/12}", "{7/35}", "{12/35}"], "a": 3, "why": "3 × 4 = 12 and 7 × 5 = 35, so the product is {12/35}.", "p": 99, "ex": [6, "Work Together · The Painted Paper · p. 98"], "t": 22.1},
        {"q": "On Sunday, Aisha used {3/4} of a bag of oranges. On Monday, she used {4/5} as many as on Sunday. How much of a bag did she use on Monday?", "o": ["{12/20} bag", "{12/9} bags", "{7/9} bag", "{7/20} bag"], "a": 0, "why": "{4/5} × {3/4} = {12/20}.", "p": 99, "ex": [6, "Work Together · The Painted Paper · p. 98"], "t": 22.1},
        {"q": "Christina and her friends shared {2/3} of a bag of snacks. Her friends ate {4/5} of what was shared. How much of the bag did her friends eat?", "o": ["{8/8} of the bag", "{6/8} of the bag", "{8/15} of the bag", "{6/15} of the bag"], "a": 2, "why": "{4/5} × {2/3} = {8/15}.", "p": 99, "ex": [4, "Multiply Straight Across · p. 98"], "t": 7.8},
        {"q": "A recipe needs {2/3} cup of sugar. Saffron makes {1/2} of the recipe. How much sugar does she need? Use simplest form.", "o": ["{3/5} cup", "{1/6} cup", "{2/5} cup", "{1/3} cup"], "a": 3, "why": "{1/2} × {2/3} = {2/6}. Divide both by 2: {2/6} = {1/3}.", "p": 100, "ex": [7, "Write the Simplest Form · p. 100"], "t": 37.9}
      ],
      [
        {"q": "Joelle thinks {7/8} × {3/10} is greater than {3/8} × {7/10}. How do you respond?", "o": ["{3/8} × {7/10} is greater.", "They are equal. Both products are {21/80}.", "She is right. {7/8} is greater than {3/8}.", "You cannot compare them."], "a": 1, "why": "{7/8} × {3/10} = {21/80} and {3/8} × {7/10} = {21/80}.", "p": 100, "ex": [8, "Find the Mistake · p. 100"], "t": 37.9},
        {"q": "{1/□} × {1/3} = {1/24}. What number goes in the box?", "o": ["8", "21", "27", "72"], "a": 0, "why": "□ × 3 = 24, so the missing denominator is 24 ÷ 3 = 8.", "p": 100, "ex": [9, "Find the Missing Number · p. 100"], "t": 22.1},
        {"q": "Why does the denominator change when you multiply {1/2} × {1/3}, but not when you add {1/3} + {1/3}?", "o": ["The denominator never changes.", "Adding changes the size of the parts.", "Multiplying finds a part of a part, so the parts get smaller.", "Multiplying always makes bigger numbers."], "a": 2, "why": "{1/2} of {1/3} is a smaller part: {1/2} × {1/3} = {1/6}. When you add, you only count parts of the same size.", "p": 100, "ex": [5, "Why Does It Work? · p. 98"], "t": 7.8},
        {"q": "{3/4} of the children in a band play brass. {2/5} of the brass players play trumpet. There are 40 children in the band. How many play trumpet?", "o": ["16", "6", "30", "12"], "a": 3, "why": "{2/5} × {3/4} = {6/20}. Then {6/20} × 40 = 12.", "p": 100, "ex": [6, "Work Together · The Painted Paper · p. 98"], "t": 22.1},
        {"q": "A puzzle is {3/5} done. Tabitha did {1/2} of the finished part. Ally did {1/3} of the finished part. A friend did the rest. What fraction of the whole puzzle did the friend do?", "o": ["{1/10}", "{1/5}", "{3/10}", "{1/6}"], "a": 0, "why": "The friend did {1/6} of the finished part, because 1 − {1/2} − {1/3} = {1/6}. Then {1/6} × {3/5} = {3/30}, and {3/30} = {1/10}.", "p": 99, "ex": [7, "Write the Simplest Form · p. 100"], "t": 37.9}
      ]
    ] },
  { id: "10-5", unit: 10, week: 8, title: "Determine the Area of Rectangles with Fractional Side Lengths", pages: "101–104", published: true,
    ican: "I can find the area of a rectangle with fractional side lengths by tiling and by multiplying.",
    video: "assets/10-5/video.mp4", poster: "assets/10-5/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/10-5/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/10-5/Lesson_10-5_Determine_the_Area_of_Rectangles_with_Fractional_Side_Lengths_Slides.pdf",
    words: [["Area", "المساحة", "The space inside a shape."], ["Square unit", "وحدة مربعة", "A square with sides of 1 unit. We use it to measure area."], ["Length", "الطول", "How long a side is."], ["Width", "العرض", "How wide a shape is."], ["Distributive Property", "خاصية التوزيع", "Break one factor into parts. 4 × 5{1/2} = 4 × 5 + 4 × {1/2}"]],
    notes: ["Area = length × width. Write the answer in square units.", "Tiling: count whole squares. Then put the parts together.", "Formula: break the mixed number. 4 × 5{1/2} = 4 × 5 + 4 × {1/2}", "Sides less than 1: {3/4} × {3/4} = {9/16}. 9 of 16 tiles.", "Both ways give the same area. "],
    quizzes: [
      [
        {"q": "The rectangle is 5{1/2} units by 4 units. How many WHOLE unit squares are inside, before you use the halves?", "o": ["20", "22", "16", "24"], "a": 0, "why": "5 × 4 = 20 whole squares.", "p": 102, "ex": [4, "One Way · Tile with Unit Squares · p. 102"], "t": 7.8, "img": "assets/10-5/q1-1.png"},
        {"q": "What is the area of a rectangle that is 5{1/2} units long and 4 units wide?", "o": ["20{1/2} square units", "22 square units", "24 square units", "9{1/2} square units"], "a": 1, "why": "4 × 5 + 4 × {1/2} = 20 + 2 = 22.", "p": 102, "ex": [5, "Another Way · Use the Formula · p. 102"], "t": 21.2},
        {"q": "Which expression is the same as 4 × 5{1/2}?", "o": ["4 × 5 × {1/2}", "4 × 5 + {1/2}", "4 + 5 + {1/2}", "4 × 5 + 4 × {1/2}"], "a": 3, "why": "Multiply BOTH parts by 4: the 5 and the {1/2}.", "p": 102, "ex": [5, "Another Way · Use the Formula · p. 102"], "t": 21.2},
        {"q": "The big square is 1 square inch. The shaded square has sides of {3/4} inch. What is the shaded area?", "o": ["{3/16} square inch", "{9/4} square inches", "{9/16} square inch", "{6/8} square inch"], "a": 2, "why": "9 of 16 tiles are shaded: {3/4} × {3/4} = {9/16}.", "p": 102, "ex": [6, "Work Together · Sides Less Than 1 · p. 102"], "t": 32.9, "img": "assets/10-5/q1-4.png"},
        {"q": "What units do we use for area?", "o": ["Degrees", "Square units", "Cubic units", "Units"], "a": 1, "why": "We measure area with squares, so we write square units.", "p": 102, "ex": [4, "One Way · Tile with Unit Squares · p. 102"], "t": 7.8}
      ],
      [
        {"q": "The shaded rectangle is {2/3} foot by {3/5} foot. What is its area?", "o": ["{6/8} square foot", "{5/15} square foot", "{5/8} square foot", "{6/15} square foot"], "a": 3, "why": "{2/3} × {3/5} = {6/15}.", "p": 103, "ex": [7, "A Shaded Rectangle · p. 103"], "t": 32.9, "img": "assets/10-5/q2-1.png"},
        {"q": "What is the area of a square with side lengths of {1/3} inch?", "o": ["{1/9} square inch", "{4/3} square inches", "{1/6} square inch", "{2/3} square inch"], "a": 0, "why": "{1/3} × {1/3} = {1/9}.", "p": 103, "ex": [6, "Work Together · Sides Less Than 1 · p. 102"], "t": 32.9},
        {"q": "A piece of paper is 1{1/4} inches long and 2 inches wide. What is its area?", "o": ["6{1/2} square inches", "2{1/4} square inches", "2{1/2} square inches", "3{1/4} square inches"], "a": 2, "why": "2 × 1 + 2 × {1/4} = 2{2/4}, and 2{2/4} = 2{1/2}.", "p": 103, "ex": [8, "A Tabletop · p. 104"], "t": 21.2},
        {"q": "A geologist studies land that is {3/4} mile wide and {7/8} mile long. What is the area?", "o": ["{10/12} square mile", "{21/32} square mile", "{21/12} square miles", "{10/32} square mile"], "a": 1, "why": "{3/4} × {7/8} = {21/32}.", "p": 104, "ex": [7, "A Shaded Rectangle · p. 103"], "t": 32.9},
        {"q": "The top of a table is 1{3/4} feet by 2 feet. What is the area?", "o": ["3{1/2} square feet", "3{3/4} square feet", "2{3/4} square feet", "7{1/2} square feet"], "a": 0, "why": "2 × 1 + 2 × {3/4} = 3{2/4}, and 3{2/4} = 3{1/2}.", "p": 104, "ex": [8, "A Tabletop · p. 104"], "t": 21.2}
      ],
      [
        {"q": "A square has an area of {16/25} square inch. What is the length of each side?", "o": ["{4/5} inch", "{8/25} inch", "{4/25} inch", "{16/5} inches"], "a": 0, "why": "4 × 4 = 16 and 5 × 5 = 25: {4/5} × {4/5} = {16/25}.", "p": 104, "ex": [9, "Find the Side of a Square · p. 104"], "t": 32.9},
        {"q": "A student says a rectangle 3 m by 2{1/4} m has an area of 6{1/4} square meters. What is the mistake?", "o": ["He should multiply 3 × 3. The area is 9.", "He did not multiply the {1/4} by 3. The area is 6{3/4}.", "He should add 3 + 2{1/4}. The area is 5{1/4}.", "There is no mistake."], "a": 1, "why": "3 × 2 + 3 × {1/4} = 6{3/4}.", "p": 103, "ex": [5, "Another Way · Use the Formula · p. 102"], "t": 21.2},
        {"q": "A farmer has a field {4/5} mile long and {9/10} mile wide. He plants wheat in {1/2} of it. What is the area of the wheat?", "o": ["{17/20} square mile", "{9/50} square mile", "{18/25} square mile", "{9/25} square mile"], "a": 3, "why": "Field: {4/5} × {9/10} = {36/50}. Half: {1/2} × {36/50} = {36/100}, and {36/100} = {9/25}.", "p": 104, "ex": [7, "A Shaded Rectangle · p. 103"], "t": 32.9},
        {"q": "Rectangle A is {1/2} m by {3/4} m. Rectangle B is {2/3} m by {5/8} m. Which has the greater area?", "o": ["They have the same area", "Rectangle A, because {3/8} is greater than {5/12}", "Rectangle B, because {5/12} is greater than {3/8}", "Rectangle A, because {3/4} is the longest side"], "a": 2, "why": "A: {1/2} × {3/4} = {3/8}, and {3/8} = {9/24}. B: {2/3} × {5/8} = {10/24}, and {10/24} = {5/12}.", "p": 104, "ex": [7, "A Shaded Rectangle · p. 103"], "t": 32.9},
        {"q": "A wall is 4 m by 2{1/2} m. A square window in the wall has sides of {1/2} m. What area of the wall is left?", "o": ["10 square meters", "9{3/4} square meters", "9{1/2} square meters", "8{1/4} square meters"], "a": 1, "why": "Wall: 4 × 2 + 4 × {1/2} = 10. Window: {1/2} × {1/2} = {1/4}. Left: 10 − {1/4} = 9{3/4}.", "p": 104, "ex": [4, "One Way · Tile with Unit Squares · p. 102"], "t": 7.8}
      ]
    ] },
  { id: "10-6", unit: 10, week: 9, title: "Represent Multiplication of Mixed Numbers", pages: "105–108", published: true,
    ican: "I can use an area model and partial products to multiply mixed numbers.",
    video: "assets/10-6/video.mp4", poster: "assets/10-6/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/10-6/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/10-6/Lesson_10-6_Represent_Multiplication_of_Mixed_Numbers_Slides.pdf",
    words: [["Area model", "نموذج المساحة", "A rectangle cut into parts. We use it to multiply."], ["Decompose", "تفكيك", "Break a number into parts. 4{1/4} is 4 and {1/4}."], ["Partial product", "ناتج ضرب جزئي", "The product of one part of the model."], ["Mixed number", "عدد كسري", "A whole number and a fraction together."], ["Factor", "عامل", "A number that you multiply."]],
    notes: ["Step 1: break each mixed number. 6{2/3} is 6 and {2/3}. 4{1/4} is 4 and {1/4}.", "Step 2: find FOUR partial products: 24, {6/4}, {8/3} and {2/12}.", "Step 3: add them with like denominators. The product is 28{1/3}.", "Do not forget the cross parts! 6 × {1/4} and {2/3} × 4.", "Check: 6{2/3} × 4{1/4} is between 6 × 4 and 7 × 5."],
    quizzes: [
      [
        {"q": "How do you decompose 6{2/3}?", "o": ["62 and {1/3}", "6 and 2 and 3", "6 and {2/3}", "{6/2} and 3"], "a": 2, "why": "A mixed number is a whole number and a fraction: 6 and {2/3}.", "p": 106, "ex": [4, "Step 1 · Decompose · p. 106"], "t": 8.4},
        {"q": "Look at the area model for 6{2/3} × 4{1/4}. What goes in the empty part?", "o": ["{7/4}", "{6/4}", "{1/24}", "10"], "a": 1, "why": "Multiply the side and the top: 6 × {1/4} = {6/4}.", "p": 106, "ex": [5, "Step 2 · Find 4 Partial Products · p. 106"], "t": 8.4, "img": "assets/10-6/q1-2.png"},
        {"q": "How many partial products do you find for 6{2/3} × 4{1/4}?", "o": ["2", "6", "3", "4"], "a": 3, "why": "Each factor has 2 parts. 2 × 2 = 4 partial products.", "p": 106, "ex": [5, "Step 2 · Find 4 Partial Products · p. 106"], "t": 8.4},
        {"q": "24 + {6/4} + {8/3} + {2/12} is the sum of the partial products. What is 6{2/3} × 4{1/4}?", "o": ["28{1/3}", "24{16/19}", "24{2/12}", "26{1/3}"], "a": 0, "why": "24 + {18/12} + {32/12} + {2/12} = 24{52/12}, and 24{52/12} = 28{1/3}.", "p": 106, "ex": [6, "Step 3 · Add Them · p. 106"], "t": 27.6},
        {"q": "What is 4{1/2} × 1{3/4}?", "o": ["5{4/6}", "4{3/8}", "4{7/8}", "7{7/8}"], "a": 3, "why": "4 + 3 + {1/2} + {3/8} = 7{7/8}.", "p": 106, "ex": [7, "Work Together · p. 106"], "t": 43.2}
      ],
      [
        {"q": "The area model shows 1{1/3} × 1{1/2}. What is the product?", "o": ["1{5/6}", "1{1/6}", "2", "2{1/6}"], "a": 2, "why": "1 + {1/2} + {1/3} + {1/6} = 2.", "p": 107, "ex": [7, "Work Together · p. 106"], "t": 43.2, "img": "assets/10-6/q2-1.png"},
        {"q": "What is 1{3/4} × 4?", "o": ["7", "4{3/4}", "{7/16}", "5{3/4}"], "a": 0, "why": "1 × 4 + {3/4} × 4 = 4 + 3 = 7.", "p": 107, "ex": [8, "Only Two Parts · p. 107"], "t": 43.2},
        {"q": "What is 3{1/3} × 1{1/2}?", "o": ["3{1/6}", "4{5/6}", "3{2/5}", "5"], "a": 3, "why": "3 + {3/2} + {1/3} + {1/6} = 5.", "p": 107, "ex": [6, "Step 3 · Add Them · p. 106"], "t": 27.6},
        {"q": "Aiden made 3{2/3} boxes of pasta. The team ate {1/3} of that amount. How many boxes did the team eat?", "o": ["4 boxes", "1{2/9} boxes", "1{2/3} boxes", "3{2/9} boxes"], "a": 1, "why": "3 × {1/3} = 1 and {2/3} × {1/3} = {2/9}. The sum is 1{2/9}.", "p": 107, "ex": [8, "Only Two Parts · p. 107"], "t": 43.2},
        {"q": "Saffron used 3{1/4} cups of sugar. She used 2{1/2} times as much flour. How much flour did she use?", "o": ["6{1/8} cups", "5{3/4} cups", "8{1/8} cups", "6{2/6} cups"], "a": 2, "why": "6 + {2/4} + {3/2} + {1/8} = 8{1/8}.", "p": 108, "ex": [9, "Times as Much · p. 108"], "t": 27.6}
      ],
      [
        {"q": "A student says 2{1/4} × 2{2/3} = 4{2/12}. What is the mistake?", "o": ["He should add. The answer is 4{11/12}.", "He forgot the two cross products. The answer is 6.", "There is no mistake.", "He forgot to multiply the fractions. The answer is 4."], "a": 1, "why": "4 + {4/3} + {2/4} + {2/12} = 6. He found only 2 × 2 and {1/4} × {2/3}.", "p": 107, "ex": [5, "Step 2 · Find 4 Partial Products · p. 106"], "t": 8.4},
        {"q": "An area model for □ × 3{1/2} has the parts 15, {5/2}, {3/4} and {1/8}. What is the missing factor?", "o": ["5{1/2}", "4{1/4}", "5{1/4}", "15{1/4}"], "a": 2, "why": "15 ÷ 3 = 5 and {3/4} ÷ 3 = {1/4}. The factor is 5 and {1/4}, or 5{1/4}.", "p": 108, "ex": [4, "Step 1 · Decompose · p. 106"], "t": 8.4},
        {"q": "Kayla has 3{1/2} quarts of soil. Leon has 2{1/3} times as much soil as Kayla. How much soil do they have together?", "o": ["11{2/3} quarts", "9{2/3} quarts", "5{5/6} quarts", "8{1/6} quarts"], "a": 0, "why": "Leon: 6 + {2/2} + {3/3} + {1/6} = 8{1/6}. Together: 8{1/6} + 3{3/6} = 11{4/6}, and 11{4/6} = 11{2/3}.", "p": 108, "ex": [9, "Times as Much · p. 108"], "t": 27.6},
        {"q": "Without multiplying exactly, which is the best estimate for 6{2/3} × 4{1/4}?", "o": ["Between 10 and 12", "Greater than 35", "Less than 24", "Between 24 and 35"], "a": 3, "why": "It is more than 6 × 4 = 24 and less than 7 × 5 = 35.", "p": 106, "ex": [6, "Step 3 · Add Them · p. 106"], "t": 27.6},
        {"q": "A rug is 2{1/2} m by 1{1/5} m. A floor is 4 m by 3 m. How much of the floor is NOT covered by the rug?", "o": ["3 square meters", "9 square meters", "10 square meters", "8{3/10} square meters"], "a": 1, "why": "Rug: 2 + {2/5} + {1/2} + {1/10} = 3. Floor: 4 × 3 = 12. Not covered: 12 − 3 = 9.", "p": 108, "ex": [7, "Work Together · p. 106"], "t": 43.2}
      ]
    ] },
  { id: "10-7", unit: 10, week: 9, title: "Multiply Mixed Numbers", pages: "109–112", published: true,
    ican: "I can multiply mixed numbers with partial products, or by writing them as fractions first.",
    video: "assets/10-7/video.mp4", poster: "assets/10-7/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/10-7/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/10-7/Lesson_10-7_Multiply_Mixed_Numbers_Slides.pdf",
    words: [["Partial product", "ناتج ضرب جزئي", "The product of one part of the model."], ["Mixed number", "عدد كسري", "A whole number and a fraction together. Example: 4{3/5}"], ["Fraction greater than 1", "كسر أكبر من 1", "The top is greater than the bottom. Example: {23/5}"], ["Decompose", "تفكيك", "Break a number into parts."], ["\"Times as much\"", "أضعاف", "These words mean multiply."]],
    notes: ["One way: break both numbers. Find 4 partial products. Add.", "Another way: write each mixed number as a fraction. Then multiply.", "Mixed number to fraction: 4{3/5}: 4 × 5 + 3 = 23, so {23/5}.", "Multiply: {23/5} × {7/3} = {161/15} = 10{11/15}", "Check: both ways give the same answer."],
    quizzes: [
      [
        {"q": "Taye shoveled 4{3/5} wheelbarrows of soil. Rosa shoveled 2{1/3} times as much. Which equation finds Rosa's soil?", "o": ["4{3/5} − 2{1/3}", "4{3/5} × 2{1/3}", "4{3/5} ÷ 2{1/3}", "4{3/5} + 2{1/3}"], "a": 1, "why": "\"Times as much\" means multiply.", "p": 110, "ex": [4, "One Way · Partial Products · p. 110"], "t": 8.0},
        {"q": "Write 4{3/5} as a fraction.", "o": ["{7/5}", "{12/5}", "{43/5}", "{23/5}"], "a": 3, "why": "4 × 5 = 20 and 20 + 3 = 23, so 4{3/5} = {23/5}.", "p": 110, "ex": [5, "Another Way · Write Fractions · p. 110"], "t": 21.4},
        {"q": "What is {23/5} × {7/3}?", "o": ["10{11/15}", "3{6/8}", "20{1/15}", "8{3/15}"], "a": 0, "why": "{23/5} × {7/3} = {161/15}, and {161/15} = 10{11/15}.", "p": 110, "ex": [6, "Multiply the Fractions · p. 110"], "t": 21.4},
        {"q": "Ava is 4{1/2} years old. Her brother Ethan is 2{1/3} times as old. How old is Ethan?", "o": ["6{5/6} years old", "8{1/6} years old", "10{1/2} years old", "9{1/2} years old"], "a": 2, "why": "{9/2} × {7/3} = {63/6}, and {63/6} = 10{1/2}.", "p": 110, "ex": [7, "Work Together · How Old Is Ethan? · p. 110"], "t": 44.0},
        {"q": "You use partial products. Your friend writes fractions. You both work correctly. What happens?", "o": ["One of you must be wrong.", "Your friend's product is bigger.", "Your product is bigger.", "You get the same product."], "a": 3, "why": "Both ways show the same multiplication, so the product is the same.", "p": 110, "ex": [6, "Multiply the Fractions · p. 110"], "t": 21.4}
      ],
      [
        {"q": "What is 2{3/5} × 1{1/3}?", "o": ["3{14/15}", "3{4/8}", "3{7/15}", "2{3/15}"], "a": 2, "why": "{13/5} × {4/3} = {52/15}, and {52/15} = 3{7/15}.", "p": 111, "ex": [6, "Multiply the Fractions · p. 110"], "t": 21.4},
        {"q": "What is 1{3/4} × 3{1/3}?", "o": ["4{4/7}", "5{5/6}", "3{3/12}", "5{1/6}"], "a": 1, "why": "{7/4} × {10/3} = {70/12}, and {70/12} = 5{5/6}.", "p": 111, "ex": [6, "Multiply the Fractions · p. 110"], "t": 21.4},
        {"q": "What is 2{2/5} × 4{1/4}?", "o": ["6{3/9}", "8{2/20}", "9{3/5}", "10{1/5}"], "a": 3, "why": "{12/5} × {17/4} = {204/20}, and {204/20} = 10{1/5}.", "p": 111, "ex": [7, "Work Together · How Old Is Ethan? · p. 110"], "t": 44.0},
        {"q": "Natalie's backpack weighs 6{2/3} pounds. Her brother's backpack weighs 2{1/4} times as much. How much does her brother's backpack weigh?", "o": ["15 pounds", "14 pounds", "12{2/12} pounds", "8{11/12} pounds"], "a": 0, "why": "{20/3} × {9/4} = {180/12}, and {180/12} = 15.", "p": 111, "ex": [7, "Work Together · How Old Is Ethan? · p. 110"], "t": 44.0},
        {"q": "Michelle's street is 1{1/2} miles long. Lucas's street is 1{2/5} times as long. How long is Lucas's street?", "o": ["2{9/10} miles", "2{1/10} miles", "1{1/10} miles", "1{2/10} miles"], "a": 1, "why": "{3/2} × {7/5} = {21/10}, and {21/10} = 2{1/10}.", "p": 111, "ex": [4, "One Way · Partial Products · p. 110"], "t": 8.0}
      ],
      [
        {"q": "Bernardo says 5{1/2} × {2/3} = 5{2/6}. Did he multiply correctly?", "o": ["No. The answer is 10{2/6}.", "Yes. {1/2} × {2/3} = {2/6}, so it is 5{2/6}.", "No. He did not multiply 5 by {2/3}. The answer is 3{2/3}.", "No. He should add. The answer is 6{1/6}."], "a": 2, "why": "{11/2} × {2/3} = {22/6}, and {22/6} = 3{2/3}.", "p": 112, "ex": [8, "Find the Mistake · p. 112"], "t": 8.0},
        {"q": "You multiply two mixed numbers. Both are greater than 1. Is the product always greater than both factors?", "o": ["Only if both fractions are equal.", "Yes. You multiply each number by more than 1.", "No. The product is between the two factors.", "No. Fractions always make numbers smaller."], "a": 1, "why": "More than 1 group of a number is always more than the number. Example: 1{1/2} × 1{1/2} = 2{1/4}.", "p": 112, "ex": [4, "One Way · Partial Products · p. 110"], "t": 8.0},
        {"q": "A rectangle is 5{1/4} yards long and 1{1/3} yards wide. Carpet costs $12 for 1 square yard. How much does carpet for the whole rectangle cost?", "o": ["$84", "$60", "$79", "$63"], "a": 0, "why": "Area: {21/4} × {4/3} = {84/12}, and {84/12} = 7. Cost: 7 × 12 = 84, so it is $84.", "p": 112, "ex": [9, "Area of a Rectangle · p. 112"], "t": 44.0},
        {"q": "Benson bought 3{1/2} pounds of dog food last week. This week, he bought 2{1/3} times as much. How much MORE did he buy this week than last week?", "o": ["5{5/6} pounds", "2{1/3} pounds", "8{1/6} pounds", "4{2/3} pounds"], "a": 3, "why": "This week: {7/2} × {7/3} = {49/6}, and {49/6} = 8{1/6}. More: 8{1/6} − 3{3/6} = 4{4/6}, and 4{4/6} = 4{2/3}.", "p": 112, "ex": [7, "Work Together · How Old Is Ethan? · p. 110"], "t": 44.0},
        {"q": "Which product is a whole number?", "o": ["2{1/4} × 1{1/4}", "2{1/4} × 1{1/3}", "2{1/4} × 1{1/2}", "2{1/4} × 1{2/5}"], "a": 1, "why": "{9/4} × {4/3} = {36/12}, and {36/12} = 3.", "p": 111, "ex": [9, "Area of a Rectangle · p. 112"], "t": 44.0}
      ]
    ] },
  { id: "10-8", unit: 10, week: 10, title: "Multiplication as Scaling", pages: "113–116", published: true,
    ican: "I can explain how the size of the factors changes the size of the product, without multiplying.",
    video: "assets/10-8/video.mp4", poster: "assets/10-8/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/10-8/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/10-8/Lesson_10-8_Multiplication_as_Scaling_Slides.pdf",
    words: [["Scaling", "تغيير المقياس", "Making a number bigger or smaller by multiplying."], ["Factor", "عامل", "A number that you multiply."], ["Product", "ناتج الضرب", "The answer when you multiply."], ["\"{2/3} as far as\"", "ثلثا المسافة", "Multiply by {2/3}. The distance is shorter."], ["\"1{1/2} times as far as\"", "مرة ونصف المسافة", "Multiply by 1{1/2}. The distance is longer."]],
    notes: ["Factor less than 1: the product is less than the other number. 12 × {3/4} is less than 12.", "Factor equal to 1: the product is the same. {8/8} = 1, so 12 × {8/8} = 12.", "Factor greater than 1: the product is greater. 12 × {5/4} is greater than 12.", "Compare with 1. Is the top less than the bottom? Then the fraction is less than 1."],
    quizzes: [
      [
        {"q": "Simon walked {2/3} as far as Miguel. Who walked farther?", "o": ["Miguel", "Simon", "They walked the same distance"], "a": 0, "why": "{2/3} is less than 1, so Simon's distance is less than Miguel's.", "p": 114, "ex": [4, "Multiply by Less Than 1 · p. 114"], "t": 8.1, "img": "assets/10-8/q1-1.png"},
        {"q": "Ming walked 1{1/2} times as far as Miguel. What do you know?", "o": ["Ming walked farther, because 1{1/2} is greater than 1", "Miguel walked farther, because 1{1/2} is a fraction", "They walked the same distance", "You must know the miles to answer"], "a": 0, "why": "Multiplying by a number greater than 1 makes the distance greater.", "p": 114, "ex": [5, "Multiply by More Than 1 · p. 114"], "t": 18.1},
        {"q": "You multiply a number by a fraction less than 1. What happens?", "o": ["The product is equal to the number.", "The product is less than the number.", "The product is always 0.", "The product is greater than the number."], "a": 1, "why": "A fraction less than 1 takes only a part of the number.", "p": 114, "ex": [6, "The Rule · p. 114"], "t": 27.2},
        {"q": "Jesse's mother tutors some students on Monday. On Wednesday, she tutors 2{3/4} times as many. Which day has more students?", "o": ["Both days are the same", "Monday", "Wednesday"], "a": 2, "why": "2{3/4} is greater than 1, so Wednesday has more students.", "p": 114, "ex": [7, "Work Together · Tutoring · p. 114"], "t": 18.1},
        {"q": "Who walked the shortest distance? Simon: {2/3} as far as Miguel. Ming: 1{1/2} times as far as Miguel.", "o": ["Ming", "Simon", "Miguel"], "a": 1, "why": "{2/3} is less than 1. Simon walked less than Miguel, and Ming walked more.", "p": 114, "ex": [4, "Multiply by Less Than 1 · p. 114"], "t": 8.1}
      ],
      [
        {"q": "{3/4} × □ is greater than {3/4}. Which fraction can go in the box?", "o": ["{1/2}", "{5/4}", "{5/8}", "{1/3}"], "a": 1, "why": "The factor must be greater than 1. Only {5/4} is greater than 1.", "p": 115, "ex": [8, "Choose the Factor · p. 115"], "t": 27.2},
        {"q": "{8/7} × □ is less than {8/7}. Which fraction can go in the box?", "o": ["{10/7}", "{8/6}", "{12/6}", "{5/7}"], "a": 3, "why": "The factor must be less than 1. Only {5/7} is less than 1.", "p": 115, "ex": [8, "Choose the Factor · p. 115"], "t": 27.2},
        {"q": "Which product is greater than its first factor?", "o": ["26 × {4/5}", "42 × {1/2}", "35 × {2/1}", "78 × {1/5}"], "a": 2, "why": "{2/1} = 2, and 2 is greater than 1. The other fractions are less than 1.", "p": 115, "ex": [6, "The Rule · p. 114"], "t": 27.2},
        {"q": "In a race, Duante's time was {8/9} of James's time. Kofi's time was {7/8} of James's time. Which order is from least time to greatest time?", "o": ["Kofi, Duante, James", "James, Duante, Kofi", "Duante, Kofi, James", "Kofi, James, Duante"], "a": 0, "why": "Both are less than James's time. {7/8} is {63/72} and {8/9} is {64/72}, so Kofi's time is the least.", "p": 115, "ex": [9, "Put Them in Order · p. 116"], "t": 36.2},
        {"q": "Jamie is {4/5} as tall as Harriet. Jenny is 1{2/5} times as tall as Harriet. Who is the tallest?", "o": ["Jenny", "Jamie", "Harriet"], "a": 0, "why": "1{2/5} is greater than 1, so Jenny is taller than Harriet. Jamie is shorter than Harriet.", "p": 115, "ex": [9, "Put Them in Order · p. 116"], "t": 36.2}
      ],
      [
        {"q": "Daisy weighs {1/3} as much as Max. Charlie weighs {3/8} as much as DAISY. Who weighs the least?", "o": ["Max", "Daisy", "Charlie", "You cannot tell"], "a": 2, "why": "Daisy is less than Max. Charlie is less than Daisy, because {3/8} is less than 1. So Charlie weighs the least.", "p": 116, "ex": [9, "Put Them in Order · p. 116"], "t": 36.2},
        {"q": "Sheet A is 1{1/2} times as long as Sheet B. Sheet C is 2{2/3} times as long as Sheet A. Sheet B is 6 cm long. How long is Sheet C?", "o": ["24 cm", "9 cm", "16 cm", "25 cm"], "a": 0, "why": "A: 6 × 1{1/2} = 9. C: 9 × 2{2/3} = 24.", "p": 116, "ex": [5, "Multiply by More Than 1 · p. 114"], "t": 18.1},
        {"q": "What happens when you multiply a whole number by {8/8}? Why?", "o": ["It gets smaller, because {8/8} is a fraction", "It stays the same, because {8/8} = 1", "It is always 8", "It is 8 times as big, because of the 8"], "a": 1, "why": "{8/8} = 1. Multiplying by 1 does not change a number.", "p": 116, "ex": [6, "The Rule · p. 114"], "t": 27.2},
        {"q": "A model tower is {5/7} as tall as the real tower. Then the students make the model 1{2/5} times as tall. Is the new model shorter than, taller than or the same height as the real tower?", "o": ["Two times as tall", "Shorter, because {5/7} is less than 1", "Taller, because 1{2/5} is greater than 1", "The same height, because {5/7} × 1{2/5} = 1"], "a": 3, "why": "{5/7} × {7/5} = {35/35}, and {35/35} = 1. So the height is the same.", "p": 116, "ex": [6, "The Rule · p. 114"], "t": 27.2},
        {"q": "Do not multiply. Which list is in order from LEAST to GREATEST?", "o": ["20 × {3/4}, 20 × {6/6}, 20 × {9/8}", "20 × {6/6}, 20 × {3/4}, 20 × {9/8}", "20 × {9/8}, 20 × {6/6}, 20 × {3/4}", "20 × {3/4}, 20 × {9/8}, 20 × {6/6}"], "a": 0, "why": "{3/4} is less than 1, {6/6} = 1, and {9/8} is greater than 1.", "p": 116, "ex": [6, "The Rule · p. 114"], "t": 27.2}
      ]
    ] },
  { id: "10-9", unit: 10, week: 10, title: "Solve Problems Involving Fractions", pages: "117–120", published: true,
    ican: "I can solve word problems with fractions.",
    video: "assets/10-9/video.mp4", poster: "assets/10-9/poster.jpg",
    slides: Array.from({ length: 12 }, (_, i) => `assets/10-9/slides/s-${String(i + 1).padStart(2, "0")}.jpg`),
    pdf: "assets/10-9/Lesson_10-9_Solve_Problems_Involving_Fractions_Slides.pdf",
    words: [["Equation", "معادلة", "A math sentence with an equals sign."], ["Unknown", "المجهول", "The number you need to find."], ["Variable", "متغير", "A letter for the unknown number. Example: w"], ["\"Of\"", "من", "{3/4} of the boys means {3/4} × the boys."], ["\"Times as many\"", "أضعاف", "These words mean multiply."]],
    notes: ["1. Read: Is it a part OF something, or times as many? Then multiply.", "2. Choose: draw a model, or write an equation.", "3. Solve: write mixed numbers as fractions. Multiply straight across.", "4. Check: multiply by less than 1, get less. Multiply by more than 1, get more.", "Units: write feet, dollars, pages or square feet."],
    quizzes: [
      [
        {"q": "{2/3} of the students in a class are boys. {3/4} of the boys bring water. What fraction of the students are boys who bring water?", "o": ["{17/12}", "{1/12}", "{5/7}", "{6/12}"], "a": 3, "why": "{3/4} × {2/3} = {6/12}.", "p": 118, "ex": [4, "A Part of a Part · p. 118"], "t": 8.0, "img": "assets/10-9/q1-1.png"},
        {"q": "Which equation fits? Let w be the fraction of the class: {3/4} of the {2/3} who are boys.", "o": ["w = {3/4} × {2/3}", "w = {3/4} − {2/3}", "w = {3/4} ÷ {2/3}", "w = {3/4} + {2/3}"], "a": 0, "why": "\"{3/4} of {2/3}\" means multiply.", "p": 118, "ex": [5, "Check with an Equation · p. 118"], "t": 8.0},
        {"q": "Victor has $57. He spends {2/3} of his money on a game. How much does he spend?", "o": ["$55", "$38", "$19", "$114"], "a": 1, "why": "{2/3} × 57 = {114/3}, and {114/3} = 38. He spends $38.", "p": 118, "ex": [6, "Work Together · Victor's Money · p. 118"], "t": 20.3},
        {"q": "Victor has $57. He spends {2/3} of his money. What fraction of his money is left?", "o": ["{2/3}", "{1/2}", "{1/3}", "{3/3}"], "a": 2, "why": "{3/3} − {2/3} = {1/3}.", "p": 118, "ex": [6, "Work Together · Victor's Money · p. 118"], "t": 20.3},
        {"q": "Which words tell you to multiply?", "o": ["take {3/4} of the boys", "how much longer", "add {3/4} to 5", "how much is left"], "a": 0, "why": "\"Of\" with a fraction means multiply.", "p": 118, "ex": [4, "A Part of a Part · p. 118"], "t": 8.0}
      ],
      [
        {"q": "Sasha's family had {3/4} of a pizza left. Sasha ate {1/2} of what was left. How much of the pizza did Sasha eat?", "o": ["{4/8}", "{4/6}", "{5/8}", "{3/8}"], "a": 3, "why": "{1/2} × {3/4} = {3/8}.", "p": 119, "ex": [4, "A Part of a Part · p. 118"], "t": 8.0},
        {"q": "Jessica ran {7/8} mile. Sheila ran 1{1/3} times as far as Jessica. How far did Sheila run?", "o": ["1{1/2} miles", "1{3/4} miles", "1{1/6} miles", "2{1/3} miles"], "a": 2, "why": "{7/8} × {4/3} = {28/24}, and {28/24} = 1{1/6}.", "p": 119, "ex": [9, "Times as Many · p. 120"], "t": 36.3},
        {"q": "A rug is 2{2/3} feet long and 1{3/4} feet wide. What is its area?", "o": ["2{6/12} square feet", "4{2/3} square feet", "3{5/7} square feet", "4{5/12} square feet"], "a": 1, "why": "{8/3} × {7/4} = {56/12}, and {56/12} = 4{2/3}.", "p": 119, "ex": [8, "Area of a Rug · p. 119"], "t": 36.3},
        {"q": "In Maya's garden, {2/3} of the flowers are roses. {5/6} of the roses are pink. What fraction of the flowers are pink roses?", "o": ["{5/9}", "{1/6}", "{7/18}", "{7/9}"], "a": 0, "why": "{5/6} × {2/3} = {10/18}, and {10/18} = {5/9}.", "p": 120, "ex": [4, "A Part of a Part · p. 118"], "t": 8.0},
        {"q": "One class gave 1{3/4} boxes of food. Another class gave 2{1/2} times as many. How many boxes did the second class give?", "o": ["4{1/4} boxes", "3{4/6} boxes", "2{3/8} boxes", "4{3/8} boxes"], "a": 3, "why": "{7/4} × {5/2} = {35/8}, and {35/8} = 4{3/8}.", "p": 120, "ex": [9, "Times as Many · p. 120"], "t": 36.3}
      ],
      [
        {"q": "A chapter has 40 pages. Connor read {7/8} of the pages. Simon read {1/5} of the pages that Connor read. How many more pages did Connor read than Simon?", "o": ["35 pages", "28 pages", "27 pages", "7 pages"], "a": 1, "why": "Connor: {7/8} × 40 = 35. Simon: {1/5} × 35 = 7. 35 − 7 = 28.", "p": 119, "ex": [7, "Two Steps · Reading · p. 119"], "t": 20.3},
        {"q": "A full bag holds 8 cups of flour. The bag is {6/7} full. Saffron uses {1/3} of the flour in the bag. How many cups does she use?", "o": ["6{6/7} cups", "{2/7} cup", "2{2/3} cups", "2{2/7} cups"], "a": 3, "why": "In the bag: {6/7} × 8 = {48/7}. She uses {1/3} × {48/7} = {48/21}, and {48/21} = 2{2/7}.", "p": 120, "ex": [7, "Two Steps · Reading · p. 119"], "t": 20.3},
        {"q": "{3/5} of the children in a class play an instrument. {5/8} of those children are girls. There are 40 children in the class. How many BOYS play an instrument?", "o": ["9", "16", "15", "24"], "a": 0, "why": "Play: {3/5} × 40 = 24. Girls: {5/8} × 24 = 15. Boys: 24 − 15 = 9.", "p": 119, "ex": [7, "Two Steps · Reading · p. 119"], "t": 20.3},
        {"q": "{4/7} of Daniel's stickers are round. {1/4} of the round stickers are red. What fraction of ALL his stickers are round but NOT red?", "o": ["{3/28}", "{3/4}", "{3/7}", "{1/7}"], "a": 2, "why": "Not red is {3/4} of the round stickers: {3/4} × {4/7} = {12/28}, and {12/28} = {3/7}.", "p": 120, "ex": [4, "A Part of a Part · p. 118"], "t": 8.0},
        {"q": "Victor had $57. He spent {2/3} of it on a game. Then he spent {1/2} of the money he had LEFT on lunch. How much money does he have now?", "o": ["$9.50", "$28.50", "$38.00", "$19.00"], "a": 0, "why": "Game: {2/3} × 57 = 38. Left: 57 − 38 = 19. Lunch: 19 ÷ 2 = 9.50. He has 19 − 9.50 = 9.50, so $9.50.", "p": 118, "ex": [6, "Work Together · Victor's Money · p. 118"], "t": 20.3}
      ]
    ] }
];
