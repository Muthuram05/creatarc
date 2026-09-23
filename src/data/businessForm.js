// Business / company onboarding questionnaire — source: "Notes" PDF.
// 22 questions grouped into 3 steps for a clean wizard flow.

export const businessSteps = [
  {
    key: '1',
    section: 'Company Information',
    fields: [
      { name: 'companyName', label: 'Registered Business / Company Name', type: 'text', required: true },
      { name: 'brandName', label: 'Brand Name', type: 'text', required: true },
      { name: 'website', label: 'Company Website', type: 'url', required: true },
      { name: 'businessEmail', label: 'Business Email', type: 'email' },
      { name: 'contactPerson', label: 'Contact Person', type: 'text' },
      { name: 'designation', label: 'Designation', type: 'text', required: true },
      { name: 'contactNumber', label: 'Contact Number', type: 'tel', required: true },
      { name: 'location', label: 'Business Location / Headquarters', type: 'text', required: true },
      { name: 'yearEstablished', label: 'No of years in the market ', type: 'text' },
    ],
  },
  {
    key: '2',
    section: 'Business Profile',
    fields: [
      {
        name: 'businessType',
        label: 'Business Type',
        type: 'select',
        required: true,
        options: [
          'Startup',
          'Small Business',
          'Medium Business',
          'Enterprise',
          'Individual / Founder',
          'Other',
        ],
      },
      { name: 'industry', label: 'Industry / Sector', type: 'text', required: true },
      { name: 'teamSize', label: 'Number of Employees / Team Size', type: 'text' },
      { name: 'currentLocations', label: 'Current Business Locations', type: 'text', required: true },
      { name: 'socialProfiles', label: 'Social Media Profiles', type: 'textarea', required: true },
      { name: 'description', label: 'Briefly describe your company in 3–5 sentences.', type: 'textarea' },
    ],
  },
  {
    key: '3',
    section: 'Working With CreatARC',
    fields: [
      { name: 'whyCreatARC', label: 'Why did you choose to approach CreatARC?', type: 'textarea' },
      { name: 'expectUnderstand', label: 'What do you expect CreatARC to understand about your business before beginning?', type: 'textarea', required: true },
      { name: 'anythingElse', label: "Is there anything about your business that we haven't asked but should know?", type: 'textarea', required: true },
      { name: 'importantResult', label: 'What is the most important result you want from this partnership?', type: 'textarea' },
      { name: 'needMost', label: 'In one sentence, what does your business need most right now?', type: 'text', required: true },
    ],
  },
]
