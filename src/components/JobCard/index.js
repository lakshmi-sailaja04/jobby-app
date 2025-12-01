import {Link} from 'react-router-dom'
import {AiFillStar} from 'react-icons/ai'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import './index.css'

const JobCard = ({job}) => {
  const {
    id,
    title,
    rating,
    location,
    employmentType,
    packagePerAnnum,
    companyLogoUrl,
    jobDescription,
  } = job

  return (
    <Link to={`/jobs/${id}`} className="job-link">
      <li className="job-card">
        <div className="job-header">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div>
            <h1 className="job-title">{title}</h1>
            <div className="rating-box">
              <AiFillStar className="star-icon" />
              <p className="rating">{rating}</p>
            </div>
          </div>
        </div>

        <div className="job-details-row">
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

        <h1 className="description-heading">Description</h1>
        <p className="description">{jobDescription}</p>
      </li>
    </Link>
  )
}

export default JobCard
