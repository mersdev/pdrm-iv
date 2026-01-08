
import { Question } from "../types";
import { STATIC_QUESTIONS } from "../data/questions";

// Helper to shuffle array
const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

// Helper to randomize options for a single question
const randomizeQuestionOptions = (q: Question): Question => {
  // Store the actual correct answer text
  const correctOptionText = q.options[q.correctOptionIndex];
  
  // Shuffle the options array
  const shuffledOptions = shuffleArray([...q.options]);
  
  // Find the new index of the correct answer
  const newCorrectIndex = shuffledOptions.indexOf(correctOptionText);
  
  return {
    ...q,
    options: shuffledOptions,
    correctOptionIndex: newCorrectIndex,
  };
};

export const generateQuizQuestions = async (count: number = 5): Promise<Question[]> => {
  // Simulate network delay for effect (reduced for better UX)
  await new Promise(resolve => setTimeout(resolve, 800));

  try {
    // 1. Get all questions
    const allQuestions = [...STATIC_QUESTIONS];
    let selectedQuestions: Question[] = [];
    const selectedIds = new Set<string>();

    // 2. MANDATORY PHASE: Guarantee 'Trick/Structure' questions
    // We want at least 1 for short quizzes, 2 for medium/long quizzes
    // These ensure the student ALWAYS faces the "10 Departments" challenge
    const trickPool = shuffleArray(allQuestions.filter(q => q.id.startsWith('pdrm-trick')));
    const mandatoryCount = Math.max(1, Math.floor(count * 0.2)); // 20% of quiz is mandatory structure
    
    for (let i = 0; i < mandatoryCount && i < trickPool.length; i++) {
        selectedQuestions.push(trickPool[i]);
        selectedIds.add(trickPool[i].id);
    }

    // 3. RANDOM PHASE: Define Distribution Ratios for the remaining slots
    // Adjusted ratios to account for the mandatory slots already taken
    const remainingCount = count - selectedQuestions.length;
    
    const ratios = {
      pdrm: 0.3,   // General PDRM (Directors, ranks, history)
      sultan: 0.3, // Royal Institution
      fed: 0.2,    // Federal Govt
      list: 0.1,   // Federal/State Lists
      court: 0.1   // Courts
    };

    const pools = {
      pdrm: shuffleArray(allQuestions.filter(q => q.id.startsWith('pdrm-') && !q.id.startsWith('pdrm-trick'))),
      sultan: shuffleArray(allQuestions.filter(q => q.id.startsWith('sultan'))),
      fed: shuffleArray(allQuestions.filter(q => q.id.startsWith('fed'))),
      list: shuffleArray(allQuestions.filter(q => q.id.startsWith('list'))),
      court: shuffleArray(allQuestions.filter(q => q.id.startsWith('court'))),
    };

    // 4. Select questions based on ratios
    for (const [key, ratio] of Object.entries(ratios)) {
      const poolKey = key as keyof typeof pools;
      const pool = pools[poolKey];
      const targetCount = Math.ceil(remainingCount * ratio); // Use ceil to ensure we fill up
      
      let added = 0;
      for (const q of pool) {
          if (added >= targetCount) break;
          if (!selectedIds.has(q.id)) {
              selectedQuestions.push(q);
              selectedIds.add(q.id);
              added++;
          }
      }
    }

    // 5. Fill remaining slots if any (due to rounding or empty pools)
    const finalNeeded = count - selectedQuestions.length;
    if (finalNeeded > 0) {
      const leftovers = shuffleArray(
        allQuestions.filter(q => !selectedIds.has(q.id))
      );
      selectedQuestions.push(...leftovers.slice(0, finalNeeded));
    }

    // 6. Trim to exact count (in case ceil added too many)
    selectedQuestions = selectedQuestions.slice(0, count);

    // 7. Final Shuffle to mix categories and randomize options
    return shuffleArray(selectedQuestions).map(randomizeQuestionOptions);

  } catch (error) {
    console.error("Failed to generate quiz:", error);
    return shuffleArray(STATIC_QUESTIONS).slice(0, count).map(randomizeQuestionOptions);
  }
};
