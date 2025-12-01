import {useState} from 'react'
import Cookies from 'js-cookie'
import {useHistory, Redirect} from 'react-router-dom'
import './index.css'

const LoginForm = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showSubmitErr, setShowSubmitErr] = useState(false)
  const [errMsg, setErrMsg] = useState('')

  const history = useHistory()

  const onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }
  const onSubmitFailure = msg => {
    setShowSubmitErr(true)
    setErrMsg(msg)
  }
  const submitForm = async event => {
    event.preventDefault()
    const userDetails = {username, password}

    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok === true) {
      onSubmitSuccess(data.jwt_token)
      console.log(data)
    } else {
      onSubmitFailure(data.error_msg)
      console.log(data.error_msg)
    }
  }
  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken !== undefined) {
    return <Redirect to="/" />
  }
  return (
    <div className="bg">
      <div className="form-container">
        <div className="jobby-logo-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="logo"
          />
        </div>
        <form className="form-details-container" onSubmit={submitForm}>
          <label htmlFor="username" className="labels">
            USERNAME
            <input
              type="text"
              id="username"
              className="input-field"
              placeholder="Username"
              value={username}
              onChange={e => setUsername(e.target.value)}
            />
          </label>
          <label htmlFor="password" className="labels">
            PASSWORD
            <input
              type="password"
              id="password"
              className="input-field"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </label>
          <button type="submit" className="btn">
            Login
          </button>
          {showSubmitErr && <p className="err-msg">*{errMsg}</p>}
        </form>
      </div>
    </div>
  )
}
export default LoginForm
