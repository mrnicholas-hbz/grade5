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

const LEVELS = [
  { name: "Level 1 · Warm-Up", short: "Warm-Up", color: "green", icon: "🟢", note: "Questions just like the worked examples in the book." },
  { name: "Level 2 · Test Ready", short: "Test Ready", color: "yellow", icon: "🟡", note: "Questions from the book's On My Own pages. These are like your test!" },
  { name: "Level 3 · Boss Level", short: "Boss Level", color: "red", icon: "🔴", note: "Hard thinking questions based on the book's problems. Beat the boss to win the trophy!" }
];

const LESSONS = [
  { id: "8-1", unit: 8, week: 1, title: "Division Patterns with Decimals and Powers of 10", pages: "3–6", published: false,
    ican: "I can use place-value patterns to divide a decimal by a power of 10, and explain the patterns." },
  { id: "8-2", unit: 8, week: 1, title: "Estimate Quotients of Decimals", pages: "7–10", published: false,
    ican: "I can estimate quotients of decimals, and use my estimate to check if an answer is reasonable." },
  { id: "8-3", unit: 8, week: 2, title: "Represent Division of Decimals by a Whole Number", pages: "11–14", published: false,
    ican: "I can show division of decimals by whole numbers using equal sharing or equal grouping." },
  { id: "8-4", unit: 8, week: 2, title: "Divide Decimals by Whole Numbers", pages: "15–18", published: false,
    ican: "I can use place value and equivalent representations to divide a decimal by a whole number." },
  { id: "8-5", unit: 8, week: 2, title: "Divide Whole Numbers by Decimals", pages: "19–22", published: false,
    ican: "I can use decimal grids, or an equivalent equation with a whole-number divisor, to solve a division equation." },
  { id: "8-6", unit: 8, week: 3, title: "Divide Decimals by Decimals", pages: "23–26", published: false,
    ican: "I can write an equivalent equation with whole numbers to solve a division equation." },
  { id: "9-1", unit: 9, week: 3, title: "Estimating Sums and Differences of Fractions", pages: "37–40", published: false,
    ican: "I can use benchmark numbers to estimate sums and differences of fractions, and check if an answer is reasonable." },
  { id: "9-2", unit: 9, week: 3, title: "Represent Addition of Fractions with Unlike Denominators", pages: "43–46", published: false,
    ican: "I can use a representation to add fractions with unlike denominators, and explain how." },
  { id: "9-3", unit: 9, week: 4, title: "Add Fractions with Unlike Denominators", pages: "47–50", published: false,
    ican: "I can add fractions with unlike denominators, and explain how." },
  { id: "9-4", unit: 9, week: 4, title: "Represent Subtraction of Fractions with Unlike Denominators", pages: "51–54", published: false,
    ican: "I can use a representation to subtract fractions with unlike denominators, and explain how." },
  { id: "9-5", unit: 9, week: 4, title: "Subtract Fractions with Unlike Denominators", pages: "55–58", published: false,
    ican: "I can subtract fractions with unlike denominators, and explain how." },
  { id: "9-6", unit: 9, week: 5, title: "Add Mixed Numbers with Unlike Denominators", pages: "59–62", published: false,
    ican: "I can add mixed numbers with unlike denominators, and explain how." },
  { id: "9-7", unit: 9, week: 5, title: "Subtract Mixed Numbers with Unlike Denominators", pages: "63–66", published: false,
    ican: "I can subtract mixed numbers with unlike denominators, and explain how." },
  { id: "9-8", unit: 9, week: 5, title: "Add and Subtract Mixed Numbers with Regrouping", pages: "67–70", published: false,
    ican: "I can add and subtract mixed numbers with regrouping." },
  { id: "9-9", unit: 9, week: 6, title: "Solve Problems Involving Fractions and Mixed Numbers", pages: "71–74", published: false,
    ican: "I can solve word problems with fractions and mixed numbers." },
  { id: "10-1", unit: 10, week: 6, title: "Represent Multiplication of a Fraction by a Whole Number", pages: "83–86", published: false,
    ican: "I can use a representation to multiply a whole number by a fraction, and explain how." },
  { id: "10-2", unit: 10, week: 7, title: "Multiply a Fraction by a Whole Number", pages: "87–90", published: false,
    ican: "I can multiply a whole number by a fraction." },
  { id: "10-3", unit: 10, week: 7, title: "Represent Multiplication of a Fraction by a Fraction", pages: "93–96", published: false,
    ican: "I can use a representation to multiply a fraction by a fraction, and explain how." },
  { id: "10-4", unit: 10, week: 8, title: "Multiply a Fraction by a Fraction", pages: "97–100", published: false,
    ican: "I can multiply a fraction by a fraction." },
  { id: "10-5", unit: 10, week: 8, title: "Determine the Area of Rectangles with Fractional Side Lengths", pages: "101–104", published: false,
    ican: "I can find the area of a rectangle with fractional side lengths by tiling and by multiplying." },
  { id: "10-6", unit: 10, week: 9, title: "Represent Multiplication of Mixed Numbers", pages: "105–108", published: false,
    ican: "I can use an area model and partial products to multiply mixed numbers." },
  { id: "10-7", unit: 10, week: 9, title: "Multiply Mixed Numbers", pages: "109–112", published: false,
    ican: "I can multiply mixed numbers with partial products, or by writing them as fractions first." },
  { id: "10-8", unit: 10, week: 10, title: "Multiplication as Scaling", pages: "113–116", published: false,
    ican: "I can explain how the size of the factors changes the size of the product, without multiplying." },
  { id: "10-9", unit: 10, week: 10, title: "Solve Problems Involving Fractions", pages: "117–120", published: false,
    ican: "I can solve word problems with fractions." }
];
