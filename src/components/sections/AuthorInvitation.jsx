import { HOW_TO_APPLY } from '@constants/content'
import './AuthorInvitation.css'

const [invitationLead, invitationAccent] = HOW_TO_APPLY.eyebrow.split(' for ')

export function AuthorInvitation() {

  return (
    <header className="author-invitation">
      <h2 id="author-invitation-title" className="section-title">{invitationLead}{' for '}<em>{invitationAccent}</em></h2>
    </header>
  )
}

