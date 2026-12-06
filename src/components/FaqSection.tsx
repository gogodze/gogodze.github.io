import Icon from "./ui/Icon";
import "./faq.css";

const questions = [
  {
    question: "What can we build together?",
    answer:
      "Full-stack web applications, .NET backends, Blazor interfaces, storefronts, and creative React experiences are all in my wheelhouse. If your idea doesn’t fit neatly into a category, that’s a good reason to talk.",
  },
  {
    question: "What should I include in my first message?",
    answer:
      "A short introduction, what you’re hoping to build, and any timeline or budget you have in mind are a great start. You don’t need a polished brief — we can work out the details together.",
  },
  {
    question: "What happens after I reach out?",
    answer:
      "We’ll start with a conversation about your idea, what you need, and whether we’re a good fit. From there, we can discuss scope, approach, and next steps. No commitment needed to say hello.",
  },
];

export default function FaqSection() {
  return (
    <section className="faq-section shell" aria-labelledby="faq-title">
      <h1 id="faq-title">
        Questions <span>&amp; answers</span>
      </h1>
      <div className="faq-list">
        {questions.map(({ question, answer }) => (
          <details key={question}>
            <summary>
              {question}
              <Icon name="add" className="faq-toggle" size={22} />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
