/* Centralized clinic data for Dr Jain's Super Speciality.
   Future PHP/MySQL integration can replace this object with API responses. */
window.clinicData = {
  name: "Dr Jain's Super Speciality",
  shortName: "Dr Jain's",
  tagline: "Advanced Care. Confident Smiles.",
  email: "drjainraj@gmail.com",
  phones: {
    primary: "+91 9910065989",
    secondary: "+91 9968980683",
    drRajnish: "+91 9910065005",
    drPratibha: "+91 9910065006"
  },
  whatsapp: "919910065989",
  whatsappMessage: "Hello Dr Jain's Super Speciality, I would like to enquire about an appointment.",
  hours: [
    { day: "Monday", time: "10:00 AM – 08:30 PM" },
    { day: "Tuesday", time: "10:00 AM – 08:30 PM" },
    { day: "Wednesday", time: "10:00 AM – 08:30 PM" },
    { day: "Thursday", time: "10:00 AM – 08:30 PM" },
    { day: "Friday", time: "10:00 AM – 08:30 PM" },
    { day: "Saturday", time: "10:00 AM – 08:30 PM" },
    { day: "Sunday", time: "10:00 AM – 01:00 PM" }
  ],
  locations: [
    {
      name: "Dr Jain Super Speciality Clinic",
      lines: ["QU-196B & 198, Ground Floor", "Near Income Tax Colony", "Pitampura, Delhi 110034"],
      phone: "+91 9910065989",
      mapQuery: "Pitampura Income Tax Colony Delhi 110034"
    },
    {
      name: "Radiance Dental and Cosmetic Centre",
      lines: ["LP-10C, Pitampura", "Near Hotel City Park", "Above Aggarwal Sweets", "Delhi 110034"],
      phone: "+91 9968980683",
      mapQuery: "Hotel City Park Pitampura Delhi 110034"
    }
  ],
  doctors: [
    {
      name: "Dr. Rajnish K. Jain",
      title: "Dental Surgeon & Implantologist",
      phone: "+91 9910065005",
      image: "https://images.pexels.com/photos/6129500/pexels-photo-6129500.jpeg?auto=compress&cs=tinysrgb&h=900&w=700",
      bio: "Dr. Rajnish K. Jain leads Dr Jain's Super Speciality with a focus on precision-driven dental care, implantology and full-mouth rehabilitation. His approach combines modern diagnostic support with a calm, patient-first philosophy.",
      expertise: ["Dental Implants", "Full Mouth Rehabilitation", "Root Canal Treatment", "Cosmetic Dentistry"]
    },
    {
      name: "Dr. Pratibha Jain",
      title: "Cosmetologist & Aesthetic Physician",
      phone: "+91 9910065006",
      image: "https://images.pexels.com/photos/32254667/pexels-photo-32254667.jpeg?auto=compress&cs=tinysrgb&h=900&w=700",
      bio: "Dr. Pratibha Jain heads the facial aesthetics division, offering refined, results-oriented skin and hair treatments. Her practice emphasises subtle, natural-looking enhancements delivered in a clinical setting.",
      expertise: ["Facial Aesthetics", "PRP Hair & Skin", "Chemical Peels", "Laser Hair Removal"]
    }
  ],
  dentalServices: [
    { name: "Dental Implants", slug: "dental-implants", desc: "Tooth replacement designed to restore function and appearance.", image: "https://images.pexels.com/photos/6502305/pexels-photo-6502305.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", category: "Implant", featured: true },
    { name: "Painless Root Canal Treatment", slug: "root-canal", desc: "Modern endodontic care focused on patient comfort.", image: "https://images.pexels.com/photos/6529106/pexels-photo-6529106.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", category: "Endodontic" },
    { name: "Clear Aligners", slug: "clear-aligners", desc: "Discreet orthodontic aligners for a straighter smile.", image: "https://images.pexels.com/photos/28407748/pexels-photo-28407748.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", category: "Orthodontic" },
    { name: "Fixed Crowns", slug: "crowns", desc: "Custom crowns crafted to blend with your natural teeth.", image: "https://images.pexels.com/photos/6627594/pexels-photo-6627594.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", category: "Restorative" },
    { name: "Full Mouth Rehabilitation", slug: "rehabilitation", desc: "Comprehensive restoration of form, function and aesthetics.", image: "https://images.pexels.com/photos/18662954/pexels-photo-18662954.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", category: "Restorative" },
    { name: "Dentures", slug: "dentures", desc: "Complete and partial dentures for missing teeth.", image: "https://images.pexels.com/photos/7788494/pexels-photo-7788494.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", category: "Restorative" },
    { name: "Pediatric Dentistry", slug: "pediatric", desc: "Gentle dental care tailored for children.", image: "https://images.pexels.com/photos/7800560/pexels-photo-7800560.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", category: "Pediatric" },
    { name: "Teeth Whitening", slug: "whitening", desc: "Brighten your smile with supervised whitening.", image: "https://images.pexels.com/photos/6627570/pexels-photo-6627570.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", category: "Cosmetic" },
    { name: "Laser Dentistry", slug: "laser", desc: "Minimally invasive procedures using dental lasers.", image: "https://images.pexels.com/photos/6529116/pexels-photo-6529116.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", category: "Surgical" },
    { name: "Tooth Extraction", slug: "extraction", desc: "Painless extraction including impacted tooth surgery.", image: "https://images.pexels.com/photos/3881451/pexels-photo-3881451.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", category: "Surgical" },
    { name: "Cosmetic Filling", slug: "cosmetic-filling", desc: "Tooth-coloured fillings for a seamless finish.", image: "https://images.pexels.com/photos/6627571/pexels-photo-6627571.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", category: "Cosmetic" },
    { name: "Teeth Reshaping", slug: "teeth-reshaping", desc: "Subtle contouring to refine the shape of your teeth.", image: "https://images.pexels.com/photos/4971503/pexels-photo-4971503.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", category: "Cosmetic" }
  ],
  aestheticServices: [
    { name: "PRP Hair", slug: "prp-hair", desc: "Platelet-rich plasma therapy to support hair health.", image: "https://images.pexels.com/photos/32260064/pexels-photo-32260064.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
    { name: "Vampire Facial", slug: "vampire-facial", desc: "PRP-based facial rejuvenation for skin vitality.", image: "https://images.pexels.com/photos/7581075/pexels-photo-7581075.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
    { name: "Hydra Facial", slug: "hydra-facial", desc: "Deep hydration and cleansing for refreshed skin.", image: "https://images.pexels.com/photos/7581072/pexels-photo-7581072.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
    { name: "Chemical Peel", slug: "chemical-peel", desc: "Glow peel treatments to renew skin texture.", image: "https://images.pexels.com/photos/4586717/pexels-photo-4586717.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
    { name: "Tattoo Removal", slug: "tattoo-removal", desc: "Laser-assisted tattoo removal in a clinical setting.", image: "https://images.pexels.com/photos/4586726/pexels-photo-4586726.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
    { name: "Skin Rejuvenation", slug: "skin-rejuvenation", desc: "Targeted treatments to refresh and restore skin.", image: "https://images.pexels.com/photos/7446685/pexels-photo-7446685.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
    { name: "Botox / Fillers", slug: "botox", desc: "Subtle enhancements using dermal fillers and botulinum.", image: "https://images.pexels.com/photos/4586708/pexels-photo-4586708.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
    { name: "Laser Hair Removal", slug: "laser-hair", desc: "Long-term hair reduction with laser technology.", image: "https://images.pexels.com/photos/12556700/pexels-photo-12556700.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
    { name: "Acne Treatment", slug: "acne", desc: "Clinical management of active acne and scarring.", image: "https://images.pexels.com/photos/7789649/pexels-photo-7789649.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
    { name: "Pigmentation Treatment", slug: "pigmentation", desc: "Targeted care for uneven skin tone and pigmentation.", image: "https://images.pexels.com/photos/7789640/pexels-photo-7789640.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
    { name: "Scar Removal", slug: "scar-removal", desc: "Treatments to soften and reduce the appearance of scars.", image: "https://images.pexels.com/photos/7108227/pexels-photo-7108227.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
    { name: "Carbon Facial", slug: "carbon-facial", desc: "Laser carbon facial for refined, radiant skin.", image: "https://images.pexels.com/photos/7446659/pexels-photo-7446659.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
    { name: "Skin Whitening", slug: "skin-whitening", desc: "Brightening treatments tailored to your skin.", image: "https://images.pexels.com/photos/7582553/pexels-photo-7582553.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" },
    { name: "Plasma Therapy", slug: "plasma-therapy", desc: "Advanced plasma-based skin regeneration.", image: "https://images.pexels.com/photos/7789649/pexels-photo-7789649.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" }
  ],
  testimonials: [
    { name: "Asheesh Aswal", text: "Very professional and caring team. The treatment was explained clearly and carried out with great precision.", rating: 5 },
    { name: "SK Jain", text: "Excellent dental work and a clean, modern clinic. I felt comfortable throughout the entire procedure.", rating: 5 },
    { name: "Ravi Prakash", text: "One of the best dental experiences I have had. The doctors are thorough and genuinely patient-friendly.", rating: 5 },
    { name: "Ajaibir Sirohi", text: "Highly satisfied with the results. The staff is courteous and the clinic maintains high hygiene standards.", rating: 5 },
    { name: "Sanjay Bansal", text: "Skilled doctors and modern equipment. My root canal treatment was smooth and virtually painless.", rating: 5 },
    { name: "Charanjit Singh", text: "Great experience from consultation to follow-up. The doctors take time to answer every question.", rating: 5 },
    { name: "Ankit Jain", text: "Trusted clinic in Pitampura. The facial aesthetics treatment gave natural-looking results.", rating: 5 },
    { name: "VK Jain", text: "Very clean clinic with a calm atmosphere. The implant procedure was handled with expertise.", rating: 5 },
    { name: "Sumit Jha", text: "Doctors are knowledgeable and the support staff is very helpful. Would recommend to family and friends.", rating: 5 },
    { name: "Nitin Jain", text: "Professional service and honest advice. They suggest only what is actually needed.", rating: 5 }
  ],
  blogs: [
    { title: "Saving Your Natural Teeth: Why It Matters", category: "Dental Care", date: "2025-06-12", excerpt: "Endodontic treatment and modern dentistry focus on preserving your natural teeth whenever possible. Here's why that approach matters.", image: "https://images.pexels.com/photos/3946835/pexels-photo-3946835.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", body: "Natural teeth are uniquely matched to your mouth in ways no artificial replacement can fully replicate. Modern endodontic techniques, including root canal treatment, are designed to remove infection while keeping the tooth structure intact. Whenever a tooth can be saved predictably, preserving it supports long-term oral health, maintains bone and gum support, and avoids the need for more complex replacement work later. Your dentist can assess whether a tooth is a good candidate for saving based on its condition, the extent of damage, and the health of the surrounding tissues." },
    { title: "Teeth Whitening: Realistic Expectations", category: "Cosmetic", date: "2025-05-28", excerpt: "Professional teeth whitening can brighten your smile, but results vary. Here's what to expect before you begin.", image: "https://images.pexels.com/photos/6627570/pexels-photo-6627570.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", body: "Whitening results depend on your starting shade, the type of staining, and the method used. Professional supervised whitening tends to produce more predictable results than over-the-counter products. It's important to understand that whitening works on natural tooth enamel but does not change the colour of crowns, veneers or fillings. Some patients experience temporary sensitivity, which usually settles quickly. A consultation helps determine whether whitening is suitable for you and which approach is likely to give the best result." },
    { title: "Dental Care Across Different Age Groups", category: "Dental Care", date: "2025-05-10", excerpt: "From children to seniors, dental needs change over a lifetime. A look at age-appropriate care.", image: "https://images.pexels.com/photos/7800560/pexels-photo-7800560.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", body: "Children benefit from early preventive care, habit guidance, and a positive first dental experience. Adults often need restorative and cosmetic work alongside routine maintenance. Seniors may face challenges like gum recession, wear, and tooth loss, making implant and denture options relevant. Tailoring care to each life stage helps maintain healthy teeth and gums for the long term." },
    { title: "Implant Planning: A Thoughtful Process", category: "Implant", date: "2025-04-22", excerpt: "Dental implants require careful assessment and planning. Here's an overview of the process.", image: "https://images.pexels.com/photos/6502305/pexels-photo-6502305.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", body: "Successful implant treatment begins with a thorough assessment, including imaging such as OPG X-ray to evaluate bone and surrounding structures. Planning considers the number of teeth being replaced, bone density, bite forces, and aesthetics. The procedure is typically staged, with healing time allowed between placement and the final restoration. Not everyone is an ideal candidate, so a detailed consultation is essential." },
    { title: "Understanding Dental Diagnosis", category: "Dental Care", date: "2025-04-05", excerpt: "Modern diagnostic tools help your dentist identify problems early and plan treatment accurately.", image: "https://images.pexels.com/photos/6529217/pexels-photo-6529217.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", body: "Accurate diagnosis is the foundation of effective treatment. Visual examination, digital X-rays and OPG imaging allow your dentist to detect issues that may not be visible to the naked eye, such as bone loss, hidden decay, or impacted teeth. Early detection often means simpler, less invasive treatment." },
    { title: "What Quality Dental Care Really Means", category: "Dental Care", date: "2025-03-18", excerpt: "Quality dentistry is about more than the final result. It's the process, materials and attention to detail.", image: "https://images.pexels.com/photos/8413334/pexels-photo-8413334.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", body: "Quality care combines proper diagnosis, appropriate material selection, careful technique, and clear communication. It also means recommending only necessary treatment and planning for long-term maintenance rather than quick fixes. A trustworthy clinic will explain your options, expected outcomes, and costs transparently." },
    { title: "Making the Dentist Comfortable for Children", category: "Pediatric", date: "2025-02-26", excerpt: "A child's early dental visits shape their attitude towards oral health for life.", image: "https://images.pexels.com/photos/12917374/pexels-photo-12917374.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", body: "Positive early experiences help children feel safe at the dentist. A child-friendly environment, gentle communication, and short, stress-free visits build trust. Pediatric dentistry focuses on prevention, education and early intervention, setting the foundation for a lifetime of healthy habits." },
    { title: "Skin Tone and Aesthetic Treatments", category: "Aesthetics", date: "2025-02-08", excerpt: "Aesthetic treatments should be tailored to your skin tone and concerns for safe, natural results.", image: "https://images.pexels.com/photos/7581075/pexels-photo-7581075.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", body: "Different skin tones respond differently to aesthetic treatments. A qualified practitioner will assess your skin type, concerns and goals before recommending a plan. Treatments like chemical peels, laser therapy and facials can be adjusted in intensity and approach to suit individual needs, helping to achieve subtle, natural-looking improvements." },
    { title: "Managing Acne: A Clinical Approach", category: "Aesthetics", date: "2025-01-20", excerpt: "Acne is a medical condition with effective clinical treatment options. Here's an overview.", image: "https://images.pexels.com/photos/7789649/pexels-photo-7789649.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", body: "Acne ranges from mild to severe and can leave scarring if not managed well. Clinical treatments include professional facials, chemical peels, laser therapy and prescribed skincare. A tailored approach addresses both active breakouts and the underlying causes, with ongoing maintenance to prevent recurrence." },
    { title: "Skin Rejuvenation: What Works", category: "Aesthetics", date: "2025-01-05", excerpt: "From PRP to laser, several clinically recognised methods can refresh tired skin.", image: "https://images.pexels.com/photos/7446685/pexels-photo-7446685.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", body: "Skin rejuvenation options include PRP therapy, hydra facials, chemical peels and laser treatments. Each works differently: some hydrate, some exfoliate, and others stimulate collagen. A consultation helps determine which combination is right for your skin's condition and your goals. Results are typically gradual and cumulative." }
  ],
  faqs: [
    { q: "How do I book an appointment?", a: "You can book an appointment through the Book Appointment form on this website, by calling the clinic directly, or via WhatsApp. Our team will confirm your preferred date and time." },
    { q: "Where is the clinic located?", a: "We have two locations in Pitampura, Delhi. One at QU-196B & 198, Ground Floor, near Income Tax Colony, and another at LP-10C, near Hotel City Park, above Aggarwal Sweets." },
    { q: "Do you provide dental implants?", a: "Yes. Dental implants are one of our key treatments, with planning supported by modern diagnostic imaging including OPG X-ray." },
    { q: "Do you provide root canal treatment?", a: "Yes. We offer root canal treatment with a focus on patient comfort and modern endodontic techniques." },
    { q: "Do you offer clear aligners?", a: "Yes. Clear aligners are available for patients seeking a discreet orthodontic option." },
    { q: "Do you offer pediatric dentistry?", a: "Yes. We provide gentle dental care for children in a child-friendly environment." },
    { q: "Do you provide facial aesthetic treatments?", a: "Yes. Our facial aesthetics services include PRP hair, vampire facial, hydra facial, chemical peels, laser hair removal, botox and fillers, and more." },
    { q: "Is OPG X-ray available?", a: "Yes. OPG X-ray is available at the clinic for comprehensive dental diagnosis and implant planning." },
    { q: "What are the clinic timings?", a: "Monday to Saturday: 10:00 AM to 08:30 PM. Sunday: 10:00 AM to 01:00 PM." },
    { q: "How can I contact Dr Rajnish Jain?", a: "You can reach Dr Rajnish Jain at +91 9910065005, or through the main clinic numbers listed on our contact page." }
  ],
  images: {
    heroDoctor: "https://images.pexels.com/photos/6129500/pexels-photo-6129500.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900",
    heroClinic: "https://images.pexels.com/photos/4269268/pexels-photo-4269268.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400",
    clinicInterior1: "https://images.pexels.com/photos/305567/pexels-photo-305567.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",
    clinicInterior2: "https://images.pexels.com/photos/6809639/pexels-photo-6809639.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",
    clinicInterior3: "https://images.pexels.com/photos/5355863/pexels-photo-5355863.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",
    clinicInterior4: "https://images.pexels.com/photos/6812453/pexels-photo-6812453.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",
    waitingRoom: "https://images.pexels.com/photos/8459996/pexels-photo-8459996.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",
    xray: "https://images.pexels.com/photos/6529217/pexels-photo-6529217.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",
    xrayMachine: "https://images.pexels.com/photos/6501868/pexels-photo-6501868.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",
    smile: "https://images.pexels.com/photos/3762453/pexels-photo-3762453.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",
    treatment: "https://images.pexels.com/photos/8413334/pexels-photo-8413334.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",
    pediatric: "https://images.pexels.com/photos/7800560/pexels-photo-7800560.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",
    implant: "https://images.pexels.com/photos/6502305/pexels-photo-6502305.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",
    aligners: "https://images.pexels.com/photos/28407748/pexels-photo-28407748.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",
    rct: "https://images.pexels.com/photos/6529106/pexels-photo-6529106.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",
    aesthetic: "https://images.pexels.com/photos/7581075/pexels-photo-7581075.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200",
    gallery: [
      { src: "https://images.pexels.com/photos/305567/pexels-photo-305567.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200", alt: "Modern dental clinic room", category: "Dental Clinic" },
      { src: "https://images.pexels.com/photos/4269268/pexels-photo-4269268.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200", alt: "Dental office with chair and equipment", category: "Dental Clinic" },
      { src: "https://images.pexels.com/photos/6809639/pexels-photo-6809639.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200", alt: "High-tech dental office setup", category: "Dental Clinic" },
      { src: "https://images.pexels.com/photos/5355863/pexels-photo-5355863.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200", alt: "Modern dental clinic with blue chairs", category: "Dental Clinic" },
      { src: "https://images.pexels.com/photos/8459996/pexels-photo-8459996.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200", alt: "Clinic waiting room", category: "Dental Clinic" },
      { src: "https://images.pexels.com/photos/6812453/pexels-photo-6812453.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200", alt: "Minimalist dental clinic interior", category: "Dental Clinic" },
      { src: "https://images.pexels.com/photos/7789610/pexels-photo-7789610.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200", alt: "Cosmetic consultation room", category: "Radiance Dental & Cosmetic Centre" },
      { src: "https://images.pexels.com/photos/7789604/pexels-photo-7789604.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200", alt: "Cosmetic treatment room", category: "Radiance Dental & Cosmetic Centre" },
      { src: "https://images.pexels.com/photos/7789614/pexels-photo-7789614.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200", alt: "Aesthetic procedure room", category: "Radiance Dental & Cosmetic Centre" },
      { src: "https://images.pexels.com/photos/7581075/pexels-photo-7581075.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200", alt: "Facial treatment room", category: "Radiance Dental & Cosmetic Centre" },
      { src: "https://images.pexels.com/photos/6502543/pexels-photo-6502543.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200", alt: "Dental chair setup close-up", category: "Dental Clinic" },
      { src: "https://images.pexels.com/photos/4269277/pexels-photo-4269277.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200", alt: "Organized dental office", category: "Dental Clinic" }
    ]
  }
};
