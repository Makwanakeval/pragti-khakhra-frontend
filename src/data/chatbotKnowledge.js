// Each intent has: keywords to match (English + Gujlish/Gujarati-roman),
// and a response in both languages.
export const intents = [
  {
    id: 'greeting',
    keywords: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'namaste', 'kem cho'],
    response: {
      en: "Hello! 👋 Welcome to Pragti Khakhra. How can I help you today? You can ask me about our flavours, prices, orders, or delivery.",
      gu: "Kem cho! 👋 Pragti Khakhra ma tamaru swagat che. Hu tamari kai rite madad kari saku? Flavour, price, order ke delivery vishe pucho."
    }
  },
  {
    id: 'who_are_you',
    keywords: ['who are you', 'what is pragti khakhra', 'what is pragati khakhra', 'tell me about your company', 'about you', 'company', 'su che tame'],
    response: {
      en: "I'm the Pragti Khakhra virtual assistant! Pragti Khakhra is a home-based Gujarati snack brand from Viramgam, making fresh, crispy khakhra using traditional recipes and pure ingredients.",
      gu: "Hu Pragti Khakhra no virtual assistant chu! Pragti Khakhra Viramgam ni ek gharelu Gujarati snack brand che, je fresh ane crispy khakhra traditional recipe ane shudh ingredients thi banave che."
    }
  },
  {
    id: 'why_special',
    keywords: ['what makes pragti khakhra special', 'why should i choose', 'homemade', 'fresh ingredients', 'hygienic', 'fresh daily', 'special che'],
    response: {
      en: "Great question! We're 100% homemade, use only fresh ingredients with no preservatives, prepare everything hygienically, and make khakhra fresh every day. That's why families across Viramgam trust us!",
      gu: "Saras sawaal! Ame 100% gharelu chiye, koi preservative nathi vaparta, sav hygienic rite banave chiye, ane roj fresh khakhra banave chiye. Ej karan che ke Viramgam na families ame par bharoso rakhe che!"
    }
  },
  {
    id: 'products_list',
    keywords: ['what products do you sell', 'which khakhra flavors', 'flavours available', 'flavors available', 'khakhra available', 'kya khakhara available'],
    response: {
      en: "We currently offer 4 delicious flavours: Methi, Masala, Jeera, and Sada Khakhra — all at ₹200/kg. Check them out on our Flavours page!",
      gu: "Atyare amari pase 4 flavour available che: Methi, Masala, Jeera, ane Sada Khakhra — badha ₹200/kg ma. Flavours page par joi shako cho!"
    }
  },
  {
    id: 'flavour_methi',
    keywords: ['methi khakhra', 'do you have methi'],
    response: {
      en: "Yes! Methi Khakhra is available at ₹200/kg — made with fresh fenugreek leaves for a slightly bitter, earthy flavour.",
      gu: "Ha! Methi Khakhra available che, ₹200/kg ma — fresh methi na paan thi banેલu, thoduk karu ane swadisht."
    }
  },
  {
    id: 'flavour_masala',
    keywords: ['masala khakhra', 'do you have masala'],
    response: {
      en: "Yes! Masala Khakhra is available at ₹200/kg — a flavourful mix of traditional Indian spices.",
      gu: "Ha! Masala Khakhra available che, ₹200/kg ma — traditional masala no swad."
    }
  },
  {
    id: 'flavour_jeera',
    keywords: ['jeera khakhra', 'do you have jeera'],
    response: {
      en: "Yes! Jeera Khakhra is available at ₹200/kg — light cumin flavour, great with tea.",
      gu: "Ha! Jeera Khakhra available che, ₹200/kg ma — halku jeera no swad, chai sathe saras lage."
    }
  },
  {
    id: 'flavour_sada',
    keywords: ['plain khakhra', 'sada khakhra', 'do you have plain'],
    response: {
      en: "Yes! Sada (Plain) Khakhra is available at ₹200/kg — simple, classic, and pairs with anything.",
      gu: "Ha! Sada Khakhra available che, ₹200/kg ma — simple ane classic, kaik pan sathe saras lage."
    }
  },
  {
    id: 'best_seller',
    keywords: ['most popular', 'best-selling', 'best selling', 'trending', 'which product is trending', 'best khakhra'],
    response: {
      en: "Our Masala Khakhra is the most popular flavour! But Methi is a close second among health-conscious customers.",
      gu: "Amaru Masala Khakhra sauthi popular che! Pan Methi pan health-conscious customers ma khub pasand pade che."
    }
  },
  {
    id: 'recommend',
    keywords: ['recommend', 'suggest', 'which khakhra should i', 'best for beginners', 'best for kids', 'best for senior', 'best for tea', 'spicy food', 'healthy snack', 'low-oil', 'low oil', 'crunchy', 'tasty', 'try first'],
    response: {
      en: "Sure! If you like mild flavour, try Sada or Jeera. If you enjoy spice, go for Masala. For a healthy option with a slightly earthy taste, Methi is great — it's also a good one to try first!",
      gu: "Jarur! Jo halka swad game to Sada ke Jeera try karo. Jo teekhu game to Masala saras rahese. Health mate Methi saras che — pehli var try karva mate pan best che!"
    }
  },
  {
    id: 'price',
    keywords: ['price of methi', 'price of masala', 'cost of plain', 'cost of jeera', 'khakhra ni price', 'how much', 'price su'],
    response: {
      en: "All our khakhra flavours (Methi, Masala, Jeera, Sada) are priced the same: ₹200 per kg. No hidden charges!",
      gu: "Amara badha khakhra flavour (Methi, Masala, Jeera, Sada) ni price same che: ₹200 per kg. Koi chupayelo charge nathi!"
    }
  },
  {
    id: 'discount',
    keywords: ['discount', 'offer', 'festival offer', 'combo discount', 'coupon'],
    response: {
      en: "We occasionally run festival offers and combo discounts! Follow our Contact page or reach out directly to check current offers.",
      gu: "Ame kayarek festival offer ane combo discount aapiye chiye! Amari sathe Contact page par vat karo current offers mate."
    }
  },
  {
    id: 'how_to_order',
    keywords: ['how can i place an order', 'how do i buy', 'can i order online', 'order through whatsapp', 'place order'],
    response: {
      en: "Placing an order is easy! Just go to the Order page, pick your flavours and quantity, fill in your delivery details, and submit. If you're logged in, your details auto-fill for you.",
      gu: "Order karvu khub sahelu che! Order page par jaao, flavour ane quantity pasand karo, delivery details bharo, ane submit karo. Jo login karyu hoy to details auto-fill thai jashe."
    }
  },
  {
    id: 'cancel_change_order',
    keywords: ['cancel my order', 'change my order', 'add more products after ordering', 'reorder'],
    response: {
      en: "To cancel or modify an order, please contact us directly through the Contact Us page with your order details, and we'll help you out.",
      gu: "Order cancel ke change karva mate, Contact Us page par amne order details sathe sampark karo, ame madad karishu."
    }
  },
  {
    id: 'delivery',
    keywords: ['deliver across india', 'delivery take', 'shipping charge', 'free shipping', 'track my order', 'where is my order', 'when will my order arrive', 'same-day delivery', 'express delivery'],
    response: {
      en: "We currently deliver in and around Viramgam, with FREE home delivery within Viramgam city. Orders are usually prepared and delivered fresh within 1-2 days.",
      gu: "Ame atyare Viramgam ane aaspaas delivery kariye chiye, Viramgam city ma FREE home delivery che. Order sામાન્ય rite 1-2 divas ma fresh delivered thai jay che."
    }
  },
  {
    id: 'payment',
    keywords: ['payment methods', 'pay online', 'upi', 'google pay', 'phonepe', 'paytm', 'debit card', 'credit card', 'cash on delivery', 'cod'],
    response: {
      en: "We accept Cash on Delivery for now. Online payment options (UPI, cards) are coming soon!",
      gu: "Atyare ame Cash on Delivery accept kariye chiye. Online payment (UPI, card) taraq j aavse!"
    }
  },
  {
    id: 'health',
    keywords: ['is khakhra healthy', 'weight loss', 'healthiest', 'roasted', 'fried', 'preservatives', 'artificial colors', 'diabetic', 'kids eat', 'elderly eat'],
    response: {
      en: "Our khakhra is roasted (not fried), made without preservatives or artificial colors, making it a light, healthy snack suitable for kids, elderly, and health-conscious eaters. If you have specific medical conditions like diabetes, we'd recommend checking with your doctor about portion sizes.",
      gu: "Amaru khakhra roast karel che (fried nathi), koi preservative ke artificial color nathi, etle e halku ane healthy snack che — bacha, vaddhoni, ane health-conscious loko mate saras. Diabetes jevi condition hoy to doctor ni salah lo portion babat."
    }
  },
  {
    id: 'packaging',
    keywords: ['how do you pack', 'packaging hygienic', 'shelf life', 'how should i store', 'keep it after opening', 'eco-friendly'],
    response: {
      en: "Our khakhra is packed fresh in sealed packaging to lock in crispiness. It stays fresh for 3-4 weeks if stored in an airtight container after opening.",
      gu: "Amaru khakhra fresh sealed packaging ma pack thay che jethi crispiness jadali rahe. Kholya pachi airtight container ma rakho to 3-4 avatiya sudhi fresh rahe che."
    }
  },
  {
    id: 'contact',
    keywords: ['contact number', 'how can i contact', 'whatsapp support', 'shop located', 'business hours', 'visit your shop'],
    response: {
      en: "You can reach us at +91 8200455307 or kevalm2005@gmail.com. We're located near Chamunda Mata Mandir, Dalwadi Fali, Viramgam, and open 9 AM–8 PM (Mon–Sat).",
      gu: "Amne +91 8200455307 ke kevalm2005@gmail.com par sampark karo. Ame Chamunda Mata Mandir pase, Dalwadi Fali, Viramgam ma chiye, 9 AM–8 PM (Somvar-Shanivar) khula rahiye chiye."
    }
  },
  {
    id: 'complaint',
    keywords: ['complaint', 'damaged product', 'order is missing', 'wrong product', 'replacement', 'refund', 'customer support'],
    response: {
      en: "We're sorry to hear that! Please contact us directly at +91 8200455307 or via the Contact Us form with your order details, and we'll resolve it quickly.",
      gu: "Aa sambhadi dukh thayo! Krupya +91 8200455307 par ke Contact Us form thi order details sathe sampark karo, ame jaldi thi ukel karishu."
    }
  },
  {
    id: 'bulk',
    keywords: ['gift packs', 'bulk order', 'supply to shops', 'distributor', 'wholesale', 'order for an event'],
    response: {
      en: "Yes, we do bulk and wholesale orders for events, shops, and functions! Please contact us directly to discuss quantity and pricing.",
      gu: "Ha, ame events, shops, ane functions mate bulk ane wholesale order pan kariye chiye! Quantity ane pricing mate amne sampark karo."
    }
  },
  {
    id: 'website_help',
    keywords: ['home page', 'see all products', 'add to cart', 'remove items', 'update quantity', 'checkout', 'view my orders', 'create an account', 'log in', 'reset my password'],
    response: {
      en: "You can browse all flavours on the Flavours page, place an order on the Order page, and check your order history on My Profile after logging in. Need help with something specific? Just ask!",
      gu: "Tame Flavours page par badha flavour joi shako cho, Order page par order kari shako cho, ane login karya pachi My Profile ma order history joi shako cho. Koi khaas madad joiye to pucho!"
    }
  },
];

export const fallback = {
  en: "I'm not totally sure about that one — but you can reach our team directly at +91 8200455307 or check our Flavours/Order pages. Want me to help with something else?",
  gu: "Aa vishe hu chokas nathi — pan tame amari team ne +91 8200455307 par sampark kari shako cho, ke Flavours/Order page joi shako cho. Bija kaik ma madad joiye?"
};
export const suggestedQuestions = {
  en: [
    "What flavours do you have?",
    "What is the price?",
    "Is delivery free in Viramgam?",
    "How do I place an order?",
    "Is your khakhra healthy?",
    "Do you accept bulk orders?",
  ],
  gu: [
    "Kaya flavour available che?",
    "Price su che?",
    "Viramgam ma delivery free che?",
    "Order kevi rite karvu?",
    "Khakhra healthy che?",
    "Bulk order male che?",
  ],
};