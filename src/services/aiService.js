/**
 * AI Doubt Solver Service.
 * Runs in safe Demo Mode without exposing any API keys in frontend code.
 */

const KNOWLEDGE_BASE = [
  {
    keywords: ['react', 'hook', 'useeffect', 'usestate', 'usememo', 'usecallback'],
    reply:
      'In React, `useState` manages component state, `useEffect` handles side effects (API calls, subscriptions), `useMemo` caches expensive computed values, and `useCallback` memoizes function references to prevent unnecessary child re-renders.',
  },
  {
    keywords: ['redux', 'context', 'state'],
    reply:
      'Use **Context API** for lightweight global state like theme or authentication, and **Redux Toolkit** when you have complex state transitions, multiple slices, or predictable action-driven updates (like Attendance and Study Planner).',
  },
  {
    keywords: ['attendance', '75', 'classes', 'bunk'],
    reply:
      'To reach 75% attendance from `a` attended out of `t` total classes, you must attend `x = 3t - 4a` consecutive classes. You can test exact numbers in the **Attendance Calculator** tab!',
  },
  {
    keywords: ['cgpa', 'sgpa', 'grade', 'marks'],
    reply:
      'SGPA is calculated as `Sum(Subject Credits × Grade Points) / Total Credits`. CGPA averages your semester SGPAs. Check **Academic Progress** to simulate marks and see your updated CGPA.',
  },
  {
    keywords: ['dsa', 'algorithm', 'tree', 'graph', 'dijkstra', 'complexity'],
    reply:
      "Dijkstra's shortest path algorithm runs in `O((V + E) log V)` using a min-priority queue and works on graphs with non-negative edge weights. For negative weights, use Bellman-Ford (`O(VE)`).",
  },
  {
    keywords: ['os', 'deadlock', 'process', 'thread', 'semaphore'],
    reply:
      'A deadlock occurs when 4 Coffman conditions hold simultaneously: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Breaking any one condition prevents deadlocks.',
  },
];

export async function askAcademicAI(question) {
  const trimmed = question.trim();
  if (!trimmed) {
    throw new Error('Please enter an academic question first.');
  }

  // Simulate realistic network latency
  await new Promise((resolve) => setTimeout(resolve, 650));

  if (trimmed.toLowerCase().includes('simulate error')) {
    throw new Error('AI service temporarily unavailable. Please try again.');
  }

  const lower = trimmed.toLowerCase();
  const match = KNOWLEDGE_BASE.find((entry) =>
    entry.keywords.some((kw) => lower.includes(kw))
  );

  if (match) {
    return {
      answer: match.reply,
      mode: 'Demo AI Mode',
    };
  }

  return {
    answer: `Great question about "${trimmed}". In Demo Mode: break the topic into core definitions, time/space complexity or architectural flow, and practice 2–3 examples. Try asking about React Hooks, Redux, Attendance 75% math, CGPA, DSA, or OS Deadlocks!`,
    mode: 'Demo AI Mode',
  };
}
