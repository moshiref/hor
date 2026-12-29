import { useEffect } from 'react'
import SiteShell from '@/components/layout/SiteShell'
import PageIntro from '@/components/layout/PageIntro'
import StaffRegistration from '@/components/StaffRegistration'

export default function StaffRegistrationPage() {
  useEffect(() => {
    const prev = document.title
    document.title = 'التقديم كعاملة رعاية طفولة | مركز حور العين لضيافة الأطفال'
    return () => {
      document.title = prev
    }
  }, [])

  return (
    <SiteShell>
      <PageIntro current="التقديم كعاملة رعاية طفولة" />
      {/* the form section sits right under the breadcrumb */}
      <div className="[&>section]:pt-10 sm:[&>section]:pt-14">
        <StaffRegistration />
      </div>
    </SiteShell>
  )
}
