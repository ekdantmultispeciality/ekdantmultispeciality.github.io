// Questions patients search for, shown on the home page and on each service page.

import { priceText } from "./prices";

export interface Faq {
  question: string;
  answer: string;
}

const HOW_TO_GET_AN_ESTIMATE =
  "We give you an estimate before treatment starts. Call or WhatsApp +91 79001 39417 to book a consultation.";

export const homeFaqs: Faq[] = [
  {
    question: "Where is the clinic, and which areas is it close to?",
    answer:
      "We are at Gami Terra, Sector 6, Sanpada, Navi Mumbai. If you are looking for a dentist near Vashi, Juinagar or Nerul, Sanpada is right next to Vashi and Juinagar, and Nerul is a short trip away.",
  },
  {
    question: "Is the dental clinic open on Sunday?",
    answer:
      "Yes. We are open on Sunday from 9 AM to 2 PM, and from Monday to Saturday from 9 AM to 9 PM. Please book ahead so that the right doctor is available for you.",
  },
  {
    question: "Who is the main dentist?",
    answer:
      "Dr. Reshma Rathod, a prosthodontist and implantologist, leads our dental team. A prosthodontist is a dentist with specialist training in replacing and restoring teeth, for example with implants, crowns, bridges and dentures.",
  },
  {
    question: "Can I see a dentist and a physician at the same clinic?",
    answer:
      "Yes. Along with dental care, we offer general medical consultations, diabetes and blood pressure care, physiotherapy and diet advice, all at our Sanpada clinic.",
  },
];

export const serviceFaqs: Record<string, Faq[]> = {
  "dental-implants": [
    {
      question: "How much does a dental implant cost in Navi Mumbai?",
      answer: `A dental implant at Ekdant costs ${priceText.implant}. The total for dental implant treatment depends on how many teeth are missing, the implant system, the type of crown, and whether the jawbone needs extra treatment first. ${HOW_TO_GET_AN_ESTIMATE}`,
    },
    {
      question: "Who is the dental implant specialist at Ekdant?",
      answer:
        "Dr. Reshma Rathod, MDS, is a prosthodontist and implantologist. She checks your teeth, gums and jawbone to see whether implants suit you, and explains the other options if they do not.",
    },
    {
      question: "Do you offer full mouth dental implants?",
      answer:
        "Yes. Full mouth dental implants replace all the teeth in one or both jaws. Several implants hold a fixed bridge or a denture, so you do not need one implant for every tooth. The total cost depends on the number of implants and the type of teeth fixed to them, and we give you an estimate before treatment starts.",
    },
    {
      question: "What are the options for replacing a missing tooth?",
      answer:
        "The usual options are a dental implant, a bridge or a denture. The right one depends on how many teeth are missing, the health of the teeth beside the gap, your jawbone and your budget.",
    },
  ],
  "root-canal-treatment": [
    {
      question: "How much does root canal treatment cost in Navi Mumbai?",
      answer: `Root canal treatment at Ekdant costs ${priceText.rootCanal}. The exact cost depends on which tooth needs treatment, how many canals it has, whether it was treated before, and whether it needs a crown afterwards. ${HOW_TO_GET_AN_ESTIMATE}`,
    },
    {
      question: "How much does a dental crown cost?",
      answer:
        `A dental crown at Ekdant costs ${priceText.crown}. The price depends mainly on the material, such as metal, porcelain fused to metal, or zirconia, and on the position of the tooth.`,
    },
    {
      question: "Do I need a crown after a root canal?",
      answer:
        "Often, yes, especially for back teeth that take the force of chewing. A front tooth with little damage may only need a filling. Your dentist will advise you after checking the tooth.",
    },
  ],
  orthodontics: [
    {
      question: "How much do braces cost in Navi Mumbai?",
      answer: `Braces at Ekdant cost ${priceText.braces}. The exact cost depends on the type of braces, how much the teeth need to move, and how long treatment takes. ${HOW_TO_GET_AN_ESTIMATE}`,
    },
    {
      question: "How much does Invisalign cost in Navi Mumbai?",
      answer: `Invisalign or other clear aligners at Ekdant cost ${priceText.aligners}. Simple cases need fewer aligners and cost less than complex ones. ${HOW_TO_GET_AN_ESTIMATE}`,
    },
    {
      question: "Do you offer metal braces?",
      answer:
        "Yes. Metal braces use small brackets fixed to the teeth and joined by a wire, which the orthodontist adjusts at regular visits. We also offer Invisalign and clear aligners.",
    },
    {
      question: "Are braces or clear aligners better?",
      answer:
        "Both can straighten teeth. Braces are fixed and suit a wide range of cases, including complex ones. Clear aligners are removable and less visible, but they only work if you wear them for most of the day. The orthodontist will tell you which suits your teeth.",
    },
    {
      question: "Who is the orthodontist at Ekdant?",
      answer:
        "Dr. Vikram Shetty, MDS, is our orthodontist. Please call ahead to book a time when Dr. Shetty is at the clinic.",
    },
  ],
  "pediatric-dentistry": [
    {
      question: "When should my child first see a dentist?",
      answer:
        "Plan the first visit when the first tooth appears, or by the first birthday. Early visits help the child get used to the clinic and let the dentist spot problems early.",
    },
    {
      question: "Who is the child dentist at Ekdant?",
      answer:
        "Dr. Trisha Patel, MDS, is our pediatric dentist. Please call ahead to book a time when Dr. Patel is at the clinic.",
    },
  ],
  "general-dentistry": [
    {
      question: "What are the charges for teeth cleaning in Navi Mumbai?",
      answer: `Teeth cleaning at Ekdant costs ${priceText.cleaning}. The charges depend on how much tartar there is and whether your gums need treatment too. ${HOW_TO_GET_AN_ESTIMATE} Our clinic in Sanpada is close to Vashi and Juinagar.`,
    },
    {
      question: "How often do I need a dental check-up and cleaning?",
      answer:
        "Many people do well with a dental check-up and cleaning every six months. If you have gum disease, diabetes or a high risk of cavities, your dentist may suggest coming more often.",
    },
    {
      question: "Does teeth cleaning damage the enamel?",
      answer:
        "No. Professional cleaning removes plaque and hardened tartar, not enamel. Your teeth may feel sensitive for a few days afterwards, which usually settles by itself.",
    },
    {
      question: "Do you offer wisdom tooth removal?",
      answer:
        "Yes. A wisdom tooth may need removal if it is stuck under the gum, painful, infected, decayed or harming the tooth next to it. Your dentist checks its position first, usually with an X-ray. Dr. Vishal Patil, MDS, is the oral surgeon on our team.",
    },
    {
      question: "When does a tooth need extraction?",
      answer:
        "Tooth extraction is usually a last choice, for a tooth that is too decayed, broken, loose or infected to save. Your dentist will first check whether a filling, crown or root canal can save it.",
    },
  ],
  "aesthetic-dentistry": [
    {
      question: "How much does teeth whitening cost in Navi Mumbai?",
      answer: `Teeth whitening at Ekdant costs ${priceText.whitening}. The exact cost depends on the whitening method, how stained the teeth are, and whether they need cleaning or fillings first. ${HOW_TO_GET_AN_ESTIMATE}`,
    },
    {
      question: "What can a cosmetic dentist do for my smile?",
      answer:
        "Common treatments are whitening for stains, bonding for small chips and gaps, and veneers for the shape and colour of front teeth. A smile makeover combines several of these in one plan.",
    },
    {
      question: "Does whitening work on crowns and fillings?",
      answer:
        "No. Whitening only changes the colour of natural teeth. If you have crowns, veneers or fillings on your front teeth, ask your dentist how to match the colour.",
    },
  ],
  "airway-dentistry": [
    {
      question: "What snoring treatment can a dentist offer?",
      answer:
        "A dentist can make a custom oral appliance that you wear while you sleep. It holds the lower jaw slightly forward to keep the airway open. It suits some people who snore or have mild to moderate sleep apnea.",
    },
    {
      question: "Is snoring always a sign of sleep apnea?",
      answer:
        "No, but loud snoring with pauses in breathing, choking at night or tiredness during the day can point to sleep apnea. It is diagnosed with a sleep study, so see a doctor if you notice these signs.",
    },
    {
      question: "Who provides airway dentistry at Ekdant?",
      answer: "Dr. Sonali J Patil, MDS, is a prosthodontist and airway dentist on our team.",
    },
  ],
  "dietician-nutrition-counseling": [
    {
      question: "Who is the nutritionist at Ekdant?",
      answer:
        "Sayli Patil is our dietician and nutritionist. Please call ahead to book a time when Sayli is at the clinic.",
    },
    {
      question: "What should I bring to my first visit?",
      answer:
        "Bring recent blood reports, a list of your medicines, and a note of what you usually eat in a day. This helps the dietician make a plan that fits your health and routine.",
    },
  ],
  "general-medical-consultation": [
    {
      question: "When should I see a general physician?",
      answer:
        "See a general physician for problems such as fever, cough, stomach trouble, tiredness or body pain that does not settle, for routine health checks, and for long-term conditions such as diabetes and high blood pressure. In an emergency, go to the nearest hospital.",
    },
    {
      question: "Which doctor will I see at Ekdant?",
      answer:
        "Dr. Sunil Pawar, MBBS, DNB, leads medical care at our clinic, with a focus on diabetes and the health of older adults.",
    },
  ],
  "diabetes-management": [
    {
      question: "Which doctor treats diabetes at Ekdant?",
      answer:
        "Dr. Sunil Pawar, MBBS, DNB, is our diabetes doctor. Our dietician can also help you plan meals that keep your blood sugar steady.",
    },
    {
      question: "How does diabetes affect teeth and gums?",
      answer:
        "High blood sugar raises the risk of gum disease and slows healing, and gum disease can make blood sugar harder to control. If you have diabetes, regular dental check-ups are part of looking after it.",
    },
  ],
  "hypertension-management": [
    {
      question: "Which doctor should I see for high blood pressure?",
      answer:
        "Start with a physician. At Ekdant, Dr. Sunil Pawar, MBBS, DNB, is the doctor for blood pressure checks, treatment and follow-up.",
    },
    {
      question: "Can high blood pressure have no symptoms?",
      answer:
        "Yes. Most people with high blood pressure feel nothing, so regular checks matter. Very high readings with chest pain, breathlessness, weakness or trouble speaking are an emergency: go to a hospital straight away.",
    },
  ],
};
