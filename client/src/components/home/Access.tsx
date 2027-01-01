import { TwoTone } from '../page/TwoTone'
import { Link } from 'react-router-dom'
import { ACCESS } from '../../content/home'

export function Access() {
  return (
    <section className="kf-wrap kf-sec kf-access kf-cols" id="security" aria-labelledby="access-title">
        <div>
          <h2 id="access-title"><TwoTone>Share the job. Keep your margins private.</TwoTone></h2>
          <Link className="kf-link" to="/security">
            How KingFisher protects your data
          </Link>
        </div>
        <ul>
          {ACCESS.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
    </section>
  )
}
