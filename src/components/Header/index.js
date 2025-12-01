import {Link, useHistory} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Header = () => {
  const history = useHistory()

  const onLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/')
  }
  return (
    <div className="nav-header">
      <Link to="/">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          className="website-logo"
          alt="website logo"
        />
      </Link>
      <div className="home-jons-container">
        <li>
          <Link className="items" to="/">
            Home
          </Link>
        </li>
        <li>
          <Link className="items" to="/jobs">
            Jobs
          </Link>
        </li>
      </div>
      <button type="submit" className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </div>
  )
}
export default Header
