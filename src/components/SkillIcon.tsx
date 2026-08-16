const logos: Record<string, string[]> = {
  Python: ["python"],
  "Machine Learning": ["scikitlearn"],
  "Deep Learning": ["tensorflow"],
  "TensorFlow / Keras": ["tensorflow", "keras"],
  "Computer Vision": ["opencv"],
  "Scikit-learn": ["scikitlearn"],
  "NumPy / Pandas": ["numpy", "pandas"],
  "RAG Systems": ["langchain"],
  LangChain: ["langchain"],
  LangGraph: ["langgraph"],
  "AI Agents": ["langchain"],
  "Prompt Engineering": ["huggingface"],
  Groq: ["groq"],
  Gemini: ["googlegemini"],
  React: ["react"],
  TypeScript: ["typescript"],
  "HTML / CSS": ["html5", "css"],
  "Tailwind CSS": ["tailwindcss"],
  Django: ["django"],
  "REST APIs": ["swagger"],
  Streamlit: ["streamlit"],
  "Git / GitHub": ["git", "github"],
  Docker: ["docker"],
  "Linux CLI": ["linux"],
  "AWS EC2": ["amazonaws"],
  Nginx: ["nginx"],
  Firebase: ["firebase"],
  Vite: ["vite"],
};

export default function SkillIcon({ name }: { name: string }) {
  const slugs = logos[name] ?? ["python"];

  return (
    <span className="flex items-center justify-center gap-1.5">
      {slugs.map((slug) => (
        <img
          key={slug}
          src={`/skills/${slug}.svg`}
          alt=""
          width={22}
          height={22}
          className="skill-logo"
        />
      ))}
    </span>
  );
}
