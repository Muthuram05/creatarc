// Business / company onboarding questionnaire — source: "Notes" PDF.
// 22 questions grouped into 3 steps for a clean wizard flow.

export const businessSteps = [
  {
    key: '1',
    section: 'Company Information',
    fields: [
      { name: 'companyName', label: 'Registered Business / Company Name', type: 'text' },
      { name: 'brandName', label: 'Brand Name', type: 'text' },
      { name: 'website', label: 'Company Website', type: 'url' },
      { name: 'businessEmail', label: 'Business Email', type: 'email' },
      { name: 'contactPerson', label: 'Contact Person', type: 'text' },
      { name: 'designation', label: 'Designation', type: 'text' },
      { name: 'contactNumber', label: 'Contact Number', type: 'tel' },
      { name: 'location', label: 'Business Location / Headquarters', type: 'text' },
      { name: 'yearEstablished', label: 'Year of Establishment', type: 'text' },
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
        options: [
          'Startup',
          'Small Business',
          'Medium Business',
          'Enterprise',
          'Individual / Founder',
          'Other',
        ],
      },
      { name: 'industry', label: 'Industry / Sector', type: 'text' },
      { name: 'teamSize', label: 'Number of Employees / Team Size', type: 'text' },
      { name: 'currentLocations', label: 'Current Business Locations', type: 'text' },
      { name: 'socialProfiles', label: 'Social Media Profiles', type: 'textarea' },
      { name: 'description', label: 'Briefly describe your company in 3–5 sentences.', type: 'textarea' },
    ],
  },
  {
    key: '3',
    section: 'Working With CreatARC',
    fields: [
      { name: 'whyCreatARC', label: 'Why did you choose to approach CreatARC?', type: 'textarea' },
      { name: 'expectUnderstand', label: 'What do you expect CreatARC to understand about your business before beginning?', type: 'textarea' },
      { name: 'anythingElse', label: "Is there anything about your business that we haven't asked but should know?", type: 'textarea' },
      { name: 'additionalInfo', label: 'Is there any additional information or documentation you would like to share?', type: 'textarea' },
      { name: 'importantResult', label: 'What is the most important result you want from this partnership?', type: 'textarea' },
      { name: 'needMost', label: 'In one sentence, what does your business need most right now?', type: 'text' },
    ],
  },
]
