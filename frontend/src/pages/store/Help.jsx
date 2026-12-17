
import { useState } from "react";
import { Search, ChevronDown, MessageCircle, Mail, Package, CreditCard, Truck, RotateCcw } from "lucide-react";
import "./Help.css";

const faqs = [
  {
    category: "Orders",
    icon: Package,
    questions: [
      {
        question: "How can I place an order?",
        answer: "Browse our collection, select your preferred product, add it to your cart, and proceed to checkout. Enter your shipping details and confirm your order."
      },
      {
        question: "How can I track my order?",
        answer: "You can check your order details and current order status from your account after logging in."
      },
      {
        question: "Can I cancel my order?",
        answer: "Order cancellation depends on the current order status. Please contact our support team as soon as possible for assistance."
      }
    ]
  },
  {
    category: "Shipping",
    icon: Truck,
    questions: [
      {
        question: "Do you offer delivery across India?",
        answer: "Delivery availability depends on your location and serviceability. You can check this during checkout."
      },
      {
        question: "How long does delivery take?",
        answer: "Delivery timelines may vary depending on your location and product availability."
      }
    ]
  },
  {
    category: "Payments",
    icon: CreditCard,
    questions: [
      {
        question: "What payment methods are available?",
        answer: "Available payment methods are displayed during checkout. Cash on Delivery may be available where supported."
      },
      {
        question: "Is online payment secure?",
        answer: "Please use only the payment options provided through the official VOLTARA checkout process."
      }
    ]
  },
  {
    category: "Returns & Refunds",
    icon: RotateCcw,
    questions: [
      {
        question: "How can I request a return?",
        answer: "Contact our support team with your order details and reason for the return. Our team will guide you through the process."
      },
      {
        question: "When will I receive my refund?",
        answer: "Refund timelines depend on the payment method and applicable return approval process. Contact support for an update."
      }
    ]
  }
];

function Help() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openQuestion, setOpenQuestion] = useState(null);
  const [search, setSearch] = useState("");

  const categories = ["All", ...faqs.map(item => item.category)];

  const filteredFaqs = faqs
    .filter(group => activeCategory === "All" || group.category === activeCategory)
    .map(group => ({
      ...group,
      questions: group.questions.filter(item =>
        `${item.question} ${item.answer}`.toLowerCase().includes(search.toLowerCase())
      )
    }))
    .filter(group => group.questions.length > 0);

  return (
    <main className="help-page">
      <section className="help-hero">
        <span className="help-eyebrow">VOLTARA CUSTOMER CARE</span>
        <h1>How Can We Help You?</h1>
        <p>Find answers to common questions and get the support you need.</p>

        <div className="help-search">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search for answers..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </section>

      <section className="help-content">
        <div className="help-categories">
          {categories.map(category => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => {
                setActiveCategory(category);
                setOpenQuestion(null);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="help-faq-list">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map(group => {
              const CategoryIcon = group.icon;

              return (
                <div className="help-category-group" key={group.category}>
                  <h2>
                    <CategoryIcon size={20} />
                    {group.category}
                  </h2>

                  {group.questions.map((item, index) => {
                    const questionId = `${group.category}-${index}`;
                    const isOpen = openQuestion === questionId;

                    return (
                      <div className="help-faq-item" key={questionId}>
                        <button
                          className="help-question"
                          onClick={() => setOpenQuestion(isOpen ? null : questionId)}
                        >
                          <span>{item.question}</span>
                          <ChevronDown className={isOpen ? "rotated" : ""} size={19} />
                        </button>

                        {isOpen && (
                          <div className="help-answer">
                            {item.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })
          ) : (
            <div className="help-empty">
              <Search size={30} />
              <h3>No answers found</h3>
              <p>Try another search term or select a different category.</p>
            </div>
          )}
        </div>
      </section>

      <section className="help-contact">
        <div>
          <span className="help-eyebrow">NEED MORE HELP?</span>
          <h2>Still Have Questions?</h2>
          <p>Our support team is here to help you with your queries.</p>
        </div>

        <div className="help-contact-actions">
          <a href="mailto:support@voltara.com">
            <Mail size={17} /> Email Support
          </a>
          <a href="/contact">
            <MessageCircle size={17} /> Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}

export default Help;
