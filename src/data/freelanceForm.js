// Freelancer Registration & Professional Profile Questionnaire.
// Source: "CreatARC_Freelancer_Questionnaire_Professional" PDF.
// Each numbered section is one step/page in the popup wizard.

export const freelanceSteps = [
  {
    key: '1',
    section: 'Personal & Contact Information',
    fields: [
      { name: 'fullName', label: 'Full Name', type: 'text', required: true },
      { name: 'preferredName', label: 'Preferred Name', type: 'text' },
      { name: 'age', label: 'Age', type: 'text' },
      { name: 'cityState', label: 'City & State', type: 'text', required: true },
      { name: 'country', label: 'Country', type: 'text' },
      { name: 'mobile', label: 'Mobile / WhatsApp Number', type: 'tel', required: true },
      { name: 'email', label: 'Professional Email', type: 'email', required: true },
    ],
  },
  {
    key: '2',
    section: 'Professional Profile & Skills',
    fields: [
      {
        name: 'currentRole',
        label: 'What is your current professional role?',
        type: 'text',
        required: true,
      },
      {
        name: 'skills',
        label: 'What skills or skill sets do you prefer?',
        type: 'multiselect',
        required: true,
        options: [
          'Technical / Development',
          'Creative',
          'Design',
          'Editing',
          'Copywriting',
          'Data Management',
          'Data Analytics',
          'Learning & Development',
        ],
      },
      {
        name: 'skillsOther',
        label: 'Other (please specify)',
        type: 'text',
      },
    ],
  },
  {
    key: '3',
    section: 'Preferred Working Style',
    fields: [
      {
        name: 'workingStyle',
        label: 'Which working style do you prefer?',
        type: 'choice',
        required: true,
        options: ['Independent Work', 'Team Collaboration', 'Both'],
      },
      {
        name: 'daysAvailable',
        label:
          'What days of the week are you available to work on this project? (Select all that apply)',
        type: 'multiselect',
        required: true,
        options: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
          'Flexible / Days vary by week',
        ],
      },
    ],
  },
  {
    key: '4',
    section: 'Availability & Work Capacity',
    fields: [
      {
        name: 'workingTime',
        label: 'What is your preferred working time?',
        type: 'choice',
        required: true,
        options: ['Morning', 'Afternoon', 'Evening', 'Night', 'Flexible'],
      },
      {
        name: 'hoursPerDay',
        label:
          'How many hours per day can you dedicate to this work? (Select one)',
        type: 'choice',
        required: true,
        options: [
          '1–2 hours per day',
          '2–4 hours per day',
          '4–8 hours per day',
          'Flexible / Hours vary per day',
        ],
      },
    ],
  },
  {
    key: '5',
    section: 'Motivation & Value',
    fields: [
      {
        name: 'whyInterested',
        label: 'Why are you interested in working with CreatARC?',
        type: 'textarea',
      },
      {
        name: 'valueBring',
        label: 'What value can you bring to CreatARC?',
        type: 'textarea',
      },
    ],
  },
]
