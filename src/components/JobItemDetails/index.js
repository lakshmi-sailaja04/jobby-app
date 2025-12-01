import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import {AiFillStar} from 'react-icons/ai'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import {ThreeDots} from 'react-loader-spinner'

import Cookies from 'js-cookie'
import Header from '../Header'
import './index.css'

const apiStatusConstants = {
  INITIAL: 'INITIAL',
  LOADING: 'LOADING',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
}

const JobItemDetails = () => {
  const {id} = useParams()

  const [apiStatus, setApiStatus] = useState(apiStatusConstants.INITIAL)
  const [jobDetails, setJobDetails] = useState({})
  const [similarJobs, setSimilarJobs] = useState([])

  const getJobDetails = async () => {
    setApiStatus(apiStatusConstants.LOADING)

    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs/${id}`

    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }

    const response = await fetch(url, options)

    if (response.ok) {
      const data = await response.json()

      const formattedJob = {
        companyLogoUrl: data.job_details.company_logo_url,
        companyWebsiteUrl: data.job_details.company_website_url,
        title: data.job_details.title,
        rating: data.job_details.rating,
        location: data.job_details.location,
        employmentType: data.job_details.employment_type,
        packagePerAnnum: data.job_details.package_per_annum,
        jobDescription: data.job_details.job_description,
        lifeAtCompany: data.job_details.life_at_company,
        skills: data.job_details.skills,
      }

      const formattedSimilar = data.similar_jobs.map(each => ({
        id: each.id,
        title: each.title,
        rating: each.rating,
        companyLogoUrl: each.company_logo_url,
        location: each.location,
        employmentType: each.employment_type,
        jobDescription: each.job_description,
      }))

      setJobDetails(formattedJob)
      setSimilarJobs(formattedSimilar)
      setApiStatus(apiStatusConstants.SUCCESS)
    } else {
      setApiStatus(apiStatusConstants.FAILURE)
    }
  }

  useEffect(() => {
    getJobDetails()
  }, [])

  

  const renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <ThreeDots height="50" width="50" color="#ffffff" ariaLabel="loading" />
    </div>
  )

  const renderFailure = () => (
    <div className="failure-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <button className="retry-btn" onClick={getJobDetails}>
        Retry
      </button>
    </div>
  )

  const renderSuccess = () => {
    const {
      companyLogoUrl,
      title,
      rating,
      packagePerAnnum,
      location,
      employmentType,
      jobDescription,
      companyWebsiteUrl,
      skills,
      lifeAtCompany,
    } = jobDetails

    return (
      <div className="job-details-bg">
        <div className="job-card-details">
          <div className="company-section">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              className="company-logo"
            />
            <div>
              <h1>{title}</h1>
              <div className="rating-box">
                <AiFillStar className="star-icon" />
                <p className="rating">{rating}</p>
              </div>
            </div>
          </div>

          <div className="location-section">
            <div className="location-type">
              <div className="job-location-row">
                <MdLocationOn className="job-icon" />
                <p>{location}</p>
              </div>

              <div className="job-location-row">
                <BsBriefcaseFill className="job-icon" />
                <p>{employmentType}</p>
              </div>
            </div>

            <p className="salary">{packagePerAnnum}</p>
          </div>

          <hr />

          <div className="description-section">
            <div className="desc-header">
              <h1>Description</h1>
              <a href={companyWebsiteUrl} target="_blank" rel="noreferrer">
                Visit
              </a>
            </div>
            <p>{jobDescription}</p>
          </div>

          <h1>Skills</h1>
          <ul className="skills-list">
            {skills.map(each => (
              <li key={each.name} className="skill-item">
                <img src={each.image_url} alt={each.name} />
                <p>{each.name}</p>
              </li>
            ))}
          </ul>

          <h1>Life at Company</h1>
          <div className="life-section">
            <p>{lifeAtCompany.description}</p>
            <img
              src={lifeAtCompany.image_url}
              alt="life at company"
              className="life-img"
            />
          </div>
        </div>

        <h1 className="similar-heading">Similar Jobs</h1>
        <ul className="similar-jobs">
          {similarJobs.map(each => (
            <li key={each.id} className="similar-job-card">
              <div className="similar-top">
                <img
                  src={each.companyLogoUrl}
                  alt="similar job company logo"
                  className="similar-logo"
                />

                <div className="similar-title-rating">
                  <h1 className="similar-title">{each.title}</h1>

                  <div className="similar-rating">
                    <AiFillStar className="star-icon" />
                    <p>{each.rating}</p>
                  </div>
                </div>
              </div>
              <h1 className="similar-desc-heading">Description</h1>
              <p className="similar-desc">{each.jobDescription}</p>
              <div className="location-type">
                <div className="job-location-row">
                  <MdLocationOn className="job-icon" />
                  <p>{location}</p>
                </div>

                <div className="job-location-row">
                  <BsBriefcaseFill className="job-icon" />
                  <p>{employmentType}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  const renderView = () => {
    switch (apiStatus) {
      case apiStatusConstants.LOADING:
        return renderLoader()
      case apiStatusConstants.SUCCESS:
        return renderSuccess()
      case apiStatusConstants.FAILURE:
        return renderFailure()
      default:
        return null
    }
  }

  return (
    <>
      <Header />
      {renderView()}
    </>
  )
}

export default JobItemDetails
