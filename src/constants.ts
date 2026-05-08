export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface QuizCategory {
  title: string;
  questions: Question[];
  color: string;
}

export const CATEGORIES: Record<string, QuizCategory> = {
  football: {
    title: "Football",
    color: "emerald",
    questions: [
      {
        id: 1,
        text: "Which country won the 2022 FIFA World Cup?",
        options: ["France", "Argentina", "Brazil", "Morocco"],
        correctAnswer: 1,
      },
      {
        id: 2,
        text: "Who holds the record for most Ballon d'Or awards?",
        options: ["Cristiano Ronaldo", "Pele", "Lionel Messi", "Johan Cruyff"],
        correctAnswer: 2,
      },
      {
        id: 3,
        text: "Which club has won the most UEFA Champions League titles?",
        options: ["AC Milan", "Liverpool", "Bayern Munich", "Real Madrid"],
        correctAnswer: 3,
      },
    ],
  },
  cricket: {
    title: "Cricket",
    color: "sky",
    questions: [
      {
        id: 1,
        text: "Who is known as the God of Cricket?",
        options: ["Ricky Ponting", "Sachin Tendulkar", "Brian Lara", "Virat Kohli"],
        correctAnswer: 1,
      },
      {
        id: 2,
        text: "Which country won the first-ever Cricket World Cup in 1975?",
        options: ["Australia", "India", "West Indies", "England"],
        correctAnswer: 2,
      },
      {
        id: 3,
        text: "How many balls are there in one 'over' in international cricket?",
        options: ["5", "6", "8", "4"],
        correctAnswer: 1,
      },
    ],
  },
};
