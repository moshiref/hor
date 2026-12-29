import { useEffect } from 'react'
import SiteShell from '@/components/layout/SiteShell'
import PageIntro from '@/components/layout/PageIntro'
import StudentRegistration from '@/components/StudentRegistration'

export default function RegistrationPage() {
  useEffect(() => {
    const prev = document.title
    document.title = 'تسجيل طالب/طالبة | مركز حور العين لضيافة الأطفال'
    return () => {
      document.title = prev
    }
  }, [])

  return (
    <SiteShell>
      <PageIntro current="تسجيل الطالب" tone="white" />
      {/* the form section sits right under the breadcrumb */}
      <div className="[&>section]:pt-10 sm:[&>section]:pt-14">
        <StudentRegistration />
      </div>
    </SiteShell>
  )
}
