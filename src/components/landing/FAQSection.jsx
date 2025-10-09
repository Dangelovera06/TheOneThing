
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Do I need any video editing experience?",
      answer: "Not at all! This playbook focuses on the scripts - the hardest part. The AI video tools like HeyGen and Synthesia handle the actual video creation. You just need the scripts, which this system gives you."
    },
    {
      question: "Will these scripts sound like AI wrote them?",
      answer: "No! The Hook-Heart-Help-Hope framework is specifically designed to create emotionally resonant, human-sounding scripts. You'll get prompts that produce natural, conversational content - not robotic corporate speak."
    },
    {
      question: "What AI video tools does this work with?",
      answer: "The playbook provides formatting guidance for HeyGen, Synthesia, Pictory, and other major AI video platforms. The core framework works with any video creation tool."
    },
    {
      question: "How long does it take to generate a script?",
      answer: "With the exact prompts provided, you can generate a complete first draft in 5-10 minutes. Then spend another 10-15 minutes customizing it to your voice and offer."
    },
    {
      question: "Is this just a collection of ChatGPT prompts?",
      answer: "No. This is a complete framework teaching you the psychology of what makes scripts convert, plus the exact prompts tuned for video scripts specifically. It's the system + the prompts working together."
    },
    {
      question: "What if I'm not tech-savvy?",
      answer: "Perfect! The playbook is designed for entrepreneurs and creators, not tech geeks. Everything is explained in simple, step-by-step instructions with examples."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-black relative overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-300">
            Everything you need to know before getting started
          </p>
        </div>

        <div className="space-y-4 text-left">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-900/50 backdrop-blur-sm border-2 border-gray-800 rounded-2xl overflow-hidden hover:border-purple-600/50 transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-800/50 transition-colors"
              >
                <span className="text-lg font-semibold text-white pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-purple-400 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              
              {openIndex === index && (
                <div className="px-8 pb-6 text-gray-400 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still have questions CTA */}
        <div className="mt-12"> {/* text-center is inherited from parent */}
          <p className="text-gray-400 mb-4">Still have questions?</p>
          <a
            href="#contact"
            className="text-purple-400 hover:text-purple-300 font-semibold underline"
          >
            Contact us directly
          </a>
        </div>
      </div>
    </section>
  );
}
