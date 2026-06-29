import ProfileDataChart from './ProfileDataChart'
import { siteData } from '../data/siteData'

export default function Profile() {
  const { profile } = siteData
  return (
    <section className="section profile" id="about">
      <div className="shell">
        <div className="section-kicker" data-reveal>
          <span>{profile.label}</span><span>WHO WE ARE</span>
        </div>
        <div className="profile__layout">
          <ProfileDataChart stats={profile.stats} />
          <div className="profile__content">
            <h2 data-reveal>{profile.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h2>
            <div className="profile__copy" data-reveal>{profile.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            <div className="profile__stats" data-reveal>
              {profile.stats.map((stat) => <div className="stat" key={stat.label}><div><strong>{stat.value}</strong><em>{stat.unit}</em></div><span>{stat.label}</span></div>)}
            </div>
            <div className="profile__contact" data-reveal>
              {profile.contact.map(([key, value]) => <div key={key}><span>{key}</span><strong>{value}</strong></div>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
