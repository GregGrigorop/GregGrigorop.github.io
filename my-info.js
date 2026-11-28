/* =====================================================================
   MY INFO

   This is the only file you need to edit for your personal details.
   The website reads it every time a page opens, so any change here
   shows up everywhere on the site (sidebar, home page, Contact, etc.).

   How to edit:
   - Change only the text between the quotes "like this".
   - Keep the quotes, commas, colons and brackets exactly as they are.
   - To hide an optional item, leave its value as empty quotes: ""
   - Lines starting with // are notes for you; the site ignores them.

   After saving, double-click index.html to check the result.
   ===================================================================== */

window.MY_INFO = {

  /* ---------------- You ---------------- */

  name: "Greg Grigoropoulos",
  headline: "AI Researcher / Engineer, Senior Data Scientist",   // under your name in the sidebar, and in the browser tab
  location: "Bay Area, California",
  currentlySeeking: "an AI / research internship for summer 2027, on CPT.",


  /* ---------------- Links ---------------- */

  linkedin: "https://www.linkedin.com/in/grigorios-greg-grigoropoulos-02389b125/",
  github: "https://github.com/GregGrigorop",
  brotherLinkedin: "https://www.linkedin.com/in/iliasgrigoro/",   // optional: his LinkedIn address turns "my brother" (Italian) into a link


  /* ---------------- Photo ---------------- */

  photo: "images/photo.jpg",    // file name of your picture, uploaded next to index.html; "" = no photo
  photoStyle: "round",    // "wide" = banner above your name; "round" = round portrait at the top right


  /* ---------------- Education and research ---------------- */

  advisor: "David C. Anastasiu",
  posterCoAuthors: "David C. Anastasiu",   // your name is added in front automatically
  posterSummary: `Hard-braking events (HBEs) from connected vehicles are correlated with segment-level crash rates and have been proposed
   as an abundant surrogate for sparse crash data. We test this on two different inputs. In an initial experiment, a HBE proxy built from
   aggregated five-minute loop-detector speeds (METR-LA) could not establish the association: its coefficient is statistically almost zero
   even with a 40-fold increase in crashes. We then built a real-data mechanism: a reproducible pipeline that processes 80 million
   connected-vehicle readings from the Ann Arbor Safety Pilot to detect 111,354 true HBEs, links them to 101,014 police-reported
   crashes and 27,444 road segments through the state linear-referencing system and fits Highway Safety Manual Negative-Binomial
   models. The association is now clearly evident: segments with observed hard-braking carry 1.44x the crash rate of those without,
   and among HBE segments the crash rate rises with HBE frequency (incidence-rate ratio 1.28 per e-fold, p < 10⁻³. It remains stable
   when a minimum amount of instrumented travel is required, and gets stronger on the injury-and-fatal subset. The result is clear:
   the modelling approach works on both datasets, but the HBE signal needs real kinematics that aggregated speeds cannot provide.`,
  posterLink: "https://baylearn-org.github.io/www/submissions.html#:~:text=organizational%20AI%20adoption.-,%2323,-%7C%20From%20Loop%20Detectors",        // optional: a link, or a file name like "poster.pdf"; shows a "View the poster" button
  lambdaSatYear: "2014",

  // Pictures on the Research page. The first one is shown large.
  // A picture you have not uploaded yet is simply not shown.
  researchPhotos: [
    { file: "images/baylearn-1.jpg", caption: "Presenting at the BayLearn ML Symposium, October 2026" },
    { file: "images/baylearn-2.jpg", caption: "The poster" },
    { file: "images/baylearn-3.jpg", caption: "At the symposium" },
  ],


  /* ---------------- Organisations in the Experience section ---------------- */

  companies: {
    consulting2025:       "Infosys Consulting & BP (Gen AI Squad)",                                   // Senior Data Scientist and AI Consultant, 2025
    bank:                 "UBS (via Synechron: Global AI Consulting)",                                          // Data Scientist, 2022 to 2023
    aiConsulting:         "",                                // the consultancy you joined the bank through
    searchStartup:        "DeepSearch Labs (Intelligent search engines startup)",                          // Research Engineer, 2022
    edtechStartup:        "ollo (EdTech & creator economy startup)",                          // Forbes 30 Under 30 founder's startup
    challengerBank:       "Allica Bank (Hypergrowth challenger bank, SME banking)",                    // Data Analyst and Scientist, 2021
    fintechUnicorn:       "Onfido (AI Fintech unicorn, ID/Biometrics verification & fraud detection)",    // Data Analyst (ML), 2019 to 2020
    ecommerceStartup:     "Weengs (E-commerce / 3PL startup)",                                  // 2018 to 2019
    shippingGroup:        "Dry bulk shipping group (Athens)",                                     // 2017
    constructionCompany:  "ATHLETIC KALAMATAS S.A. (Construction & Commercial company)",                         // 2004 to 2011
    footballClub:         "KALAMATA F.C. (Professional football club, first and second Greek league)",   // 2003 to 2010
    iceCreamFranchise:    "IGLOO L.P. (Biggest Ice cream franchise in Greece back then), Kalamata-Athens",                                         // 2002 to 2011
  },


  /* ---------------- Projects ---------------- */

  // GitHub projects page. Add a card by copying a whole { ... }, line.
  githubProjects: [
    { name: "Classifying images with a deep neural network", url: "", about: "Deep network image classifier.", tags: ["Deep learning", "Python"] },
    { name: "Predicting company success", url: "", about: "Supervised models that predict whether a company succeeds.", tags: ["Classification", "Python"] },
    { name: "Classifying planar data with a shallow neural network", url: "", about: "A one-hidden-layer network on non-linearly separable data.", tags: ["Neural networks", "Python"] },
  ],

  // Buttons under the three flagship projects (Personal projects page). "" = no button.
  flagshipLinks: {
    financialQA: "",       // Agentic question answering on financial reports  ("Try the live demo")
    companyResearch: "",   // Company research in seconds                       ("Try the live demo")
    textToImage: "",       // Text-to-image and text-to-video architecture      ("See the project")
  },
  textToImageProblem: "Turning a written description into a matching image or short video, without training a separate model for each subject.",
  textToImageResult: "Type a prompt and get an image, or a short video, generated to match it.",

  // Hugging Face Spaces page. List only Spaces that are public on Hugging Face.
  // While this list is empty, the page and its menu link do not appear.
  // Spaces you do not list are not on the website in any form.
  huggingFaceSpaces: [
    // { name: "Space name", url: "https://huggingface.co/spaces/your-handle/space-name", about: "One line on what the demo does.", tags: ["Streamlit", "Llama"] },
  ],


  /* ---------------- Recommendations ---------------- */

  // One line per LinkedIn screenshot, uploaded next to index.html.
  // A screenshot you have not uploaded yet is simply not shown.
  recommendations: [
    { screenshot: "images/rec-1.jpg", name: "Husayn Kassai", role: "CEO & Founder (Forbes 30U30)", company: "ollo" },
    { screenshot: "images/rec-2.jpg", name: "Miguel Brito", role: "Senior ML Engineer", company: "HubSpot" },
    { screenshot: "images/rec-3.jpg", name: "Hugo Delgado", role: "Senior DevOps Engineer", company: "Veeam Software" },
    { screenshot: "images/rec-4.jpg", name: "Daniel Tudorica", role: "Marine Manager", company: "Dry Bulk Shipping Group" },
  ],

};
