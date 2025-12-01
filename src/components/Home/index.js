import Cookies from 'js-cookie'
import {Redirect, useHistory} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const Home = () => {
  const jwt = Cookies.get('jwt_token')
  const history = useHistory()

  if (jwt === undefined) {
    return <Redirect to="/login" />
  }

  const findJobs = () => {
    history.replace('/jobs')
  }
  return (
    <div>
      <Header />
      <div className="home-bg">
        <div className="find-job-container">
          <h1 className="heading">Find The Job That Fits Your Life</h1>
          <p className="desc">
            Millions of people are searching for jobs, salary information
            company reviews. Find the job that fits your abilities and
            potential.
          </p>
          <button className="find-jobs" type="click" onClick={findJobs}>
            Find Jobs
          </button>
        </div>
      </div>
    </div>
  )
}
export default Home
