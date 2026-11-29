// A single business-onboarding questionnaire shared across the app, so the
// "Post a Task" buttons in the navbar and hero can open the same modal that the
// Business section's "Begin Onboarding" button uses.
import { createContext, useContext, useState } from 'react'
import QuestionnaireModal from './components/QuestionnaireModal.jsx'
import { businessSteps } from './data/businessForm.js'

const QuestionnaireContext = createContext(() => {})

export function QuestionnaireProvider({ children }) {
  const [open, setOpen] = useState(false)

  return (
    <QuestionnaireContext.Provider value={() => setOpen(true)}>
      {children}
      <QuestionnaireModal
        open={open}
        onClose={() => setOpen(false)}
        title="Business Onboarding"
        subtitle="Help us understand your business. Move through each section step by step — it takes about 5 minutes."
        steps={businessSteps}
      />
    </QuestionnaireContext.Provider>
  )
}

// Returns a function that opens the business questionnaire.
export function useQuestionnaire() {
  return useContext(QuestionnaireContext)
}
