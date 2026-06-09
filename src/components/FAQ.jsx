import { useState } from "react";
import "../styles/FAQ.css";

const FAQ_ITEMS = [
  {
    question: "What makes Shree Ram Library different from other study spaces?",
    answer:
      "Our premium individual cabins, disciplined study environment, separate washrooms, and guided counselling support help serious students stay focused and productive every day.",
  },
  {
    question: "Can I visit before booking a membership?",
    answer:
      "Yes. We welcome prospective students to tour the study space and understand our amenities before choosing a plan.",
  },
  {
    question: "Do you offer daily and monthly shifts?",
    answer:
      "We offer flexible shift options tailored to your routine, including morning, evening, and full-day slots.",
  },
  {
    question: "Is the library open on weekends and holidays?",
    answer:
      "Yes. We remain open every day to support both school and competitive exam preparation with consistent access.",
  },
  {
    question: "How can I enquire about memberships?",
    answer:
      "You can call directly, WhatsApp us, or visit the library — our contact section has all the details.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section
      className="faq-section section"
      id="faq"
      aria-label="Frequently asked questions"
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-head reveal">
          <div>
            <div className="kicker">FAQ</div>
            <h2 className="title md">Common questions from students</h2>
          </div>
          <p>
            Helpful answers for everyone who wants a calm, safe, and productive
            study space in Abu Road.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="faq-grid">
          {FAQ_ITEMS.map((item, index) => {
            const open = openIndex === index;
            return (
              <div
                key={index}
                className={`faq-item${open ? " open" : ""}`}
              >
                <button
                  type="button"
                  className="faq-head"
                  aria-expanded={open}
                  onClick={() => handleToggle(index)}
                >
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {open ? "−" : "+"}
                  </span>
                </button>

                <div
                  className="faq-body"
                  style={{ maxHeight: open ? "300px" : "0px" }}
                  aria-hidden={!open}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
