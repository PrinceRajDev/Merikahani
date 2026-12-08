import { HOW_TO_APPLY } from '@constants/content'
import './AuthorInvitation.css'

const [invitationLead, invitationAccent] = HOW_TO_APPLY.eyebrow.split(' for ')

export function AuthorInvitation() {

  return (
    <header className="author-invitation">
      <h2 id="author-invitation-title">{invitationLead}{' for '}<em>{invitationAccent}</em></h2>
      <svg className="author-invitation-pages" viewBox="0 0 360 104" fill="none" aria-hidden="true">
        <path d="M2 23c78-17 134-10 178 34 44-44 100-51 178-34" />
        <path d="M2 35c78-17 134-10 178 34 44-44 100-51 178-34" />
        <path d="M2 47c78-17 134-10 178 34 44-44 100-51 178-34" />
        <path d="M180 57v32" />
      </svg>
    </header>
  )
}

