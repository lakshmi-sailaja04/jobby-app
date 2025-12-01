import {useState, useEffect} from 'react'
import {ThreeDots} from 'react-loader-spinner'
import Cookies from 'js-cookie'

import Header from '../Header'
import EmploymentFilters from '../EmploymentFilters'
import SalaryFilters from '../SalaryFilters'
import SearchBar from '../SearchBar'

import JobsList from '../JobsList'

import './index.css'

const apiStatusConstants = {
  INITIAL: 'INITIAL',
  LOADING: 'LOADING',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
}

const Jobs = props => {
  const {employmentTypesList, salaryRangesList} = props

  const [apiStatus, setApiStatus] = useState(apiStatusConstants.INITIAL)
  const [profileData, setProfileData] = useState(null)

  const [profileStatus, setProfileStatus] = useState(apiStatusConstants.INITIAL)
  const [jobsStatus, setJobsStatus] = useState(apiStatusConstants.INITIAL)

  const [selectedEmployment, setSelectedEmployment] = useState([])
  const [selectedSalary, setSelectedSalary] = useState('')

  const [searchInput, setSearchInput] = useState('')
  const [jobs, setJobs] = useState([])
  const [jobsApiStatus, setJobsApiStatus] = useState(apiStatusConstants.INITIAL)

  const onChangeEmployment = id => {
    setSelectedEmployment(prev => {
      if (prev.includes(id)) {
        return prev.filter(each => each !== id)
      }
      return [...prev, id]
    })
  }

  const onChangeSalary = id => {
    setSelectedSalary(id)
  }

  const onChangeSearchInput = value => {
    setSearchInput(value)
  }

  const getProfileData = async () => {
    setApiStatus(apiStatusConstants.LOADING)

    try {
      const jwtToken = Cookies.get('jwt_token')
      const url = 'https://apis.ccbp.in/profile'
      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      }
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        const profileDetails = data.profile_details

        const formattedProfile = {
          name: profileDetails.name,
          profileImageUrl: profileDetails.profile_image_url,
          shortBio: profileDetails.short_bio,
        }

        setProfileData(formattedProfile)
        setApiStatus(apiStatusConstants.SUCCESS)
        console.log(data)
      } else {
        setApiStatus(apiStatusConstants.FAILURE)
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.FAILURE)
    }
  }
  useEffect(() => {
    getProfileData()
  }, [])

  const renderProfile = () => {
    switch (apiStatus) {
      case apiStatusConstants.LOADING:
        return (
          <div className="loader-container" data-testid="loader">
            <ThreeDots height="50" width="50" color="#ffffff" ariaLabel="loading" />
          </div>
        )
      case apiStatusConstants.SUCCESS:
        return (
          <div className="profile-container">
            <img
              src={profileData.profileImageUrl}
              alt="profile"
              className="profile-image"
            />
            <h1 className="profile-name">{profileData.name}</h1>
            <p className="profile-bio">{profileData.shortBio}</p>
          </div>
        )
      case apiStatusConstants.FAILURE:
        return (
          <div className="profile-container-failure">
            <button className="retry-btn" onClick={getProfileData}>
              Retry
            </button>
          </div>
        )
      default:
        return null
    }
  }
  const getJobsData = async () => {
    setJobsApiStatus(apiStatusConstants.LOADING)

    const jwtToken = Cookies.get('jwt_token')

    const employmentQuery = selectedEmployment.join(',')
    const salaryQuery = selectedSalary
    const searchQuery = searchInput

    const url = `https://apis.ccbp.in/jobs?employment_type=${employmentQuery}&minimum_package=${salaryQuery}&search=${searchQuery}`
    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }

    const response = await fetch(url, options)

    if (response.ok) {
      const data = await response.json()
      const updated = data.jobs.map(each => ({
        id: each.id,
        title: each.title,
        rating: each.rating,
        location: each.location,
        employmentType: each.employment_type,
        packagePerAnnum: each.package_per_annum,
        companyLogoUrl: each.company_logo_url,
        jobDescription: each.job_description,
      }))
      setJobs(updated)
      setJobsApiStatus(apiStatusConstants.SUCCESS)
    } else {
      setJobsApiStatus(apiStatusConstants.FAILURE)
    }
  }

  useEffect(() => {
    getJobsData()
  }, [selectedEmployment, selectedSalary])

  const onSearch = () => {
    getJobsData()
  }

  const renderJobsFailure = () => (
    <div className="jobs-failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-image"
      />
      <h1 className="failure-msg">Oops! Something went wrong</h1>
      <button onClick={getJobsData} className="retry-btn">
        Retry
      </button>
    </div>
  )

  const renderJobsLoader = () => (
    <div className="loader-container" data-testid="loader">
      <ThreeDots height="50" width="50" color="#ffffff" ariaLabel="loading" />
    </div>
  )

  const renderNoJobs = () => (
    <div className="no-jobs-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
        className="no-jobs-image"
      />
      <h1>No Jobs Found</h1>
      <p>We could not find any jobs. Try different filters</p>
    </div>
  )

  const renderProfileFailureRight = () => (
    <div className="failure-right">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="profile-failure-img"
      />
      <h1 className="oops-error">Oops! Something Went Wrong</h1>
      <p className="profile-error-desc">
        We cannot seem to find what you're looking for.
      </p>
      <button className="retry-btn" onClick={getProfileData}>
        Retry
      </button>
    </div>
  )

  return (
    <div>
      <Header />
      <div className="jobs-bg">
        <div className="left-panel">
          {renderProfile()}
          <hr />
          <EmploymentFilters
            employmentTypesList={employmentTypesList}
            selectedEmployment={selectedEmployment}
            onChangeEmployment={onChangeEmployment}
          />

          <hr />

          <SalaryFilters
            salaryRangesList={salaryRangesList}
            selectedSalary={selectedSalary}
            onChangeSalary={onChangeSalary}
          />
        </div>
        <div className="right-panel">
          <SearchBar
            searchInput={searchInput}
            onChangeSearchInput={onChangeSearchInput}
            onSearch={onSearch}
          />

          {apiStatus === apiStatusConstants.FAILURE &&
            renderProfileFailureRight()}
          {apiStatus === apiStatusConstants.SUCCESS && (
            <>
              {jobsApiStatus === apiStatusConstants.SUCCESS &&
                (jobs.length > 0 ? <JobsList jobs={jobs} /> : renderNoJobs())}
              {jobsApiStatus === apiStatusConstants.FAILURE &&
                renderJobsFailure()}
              {jobsApiStatus === apiStatusConstants.LOADING &&
                renderJobsLoader()}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
export default Jobs
