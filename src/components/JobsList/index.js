import JobCard from '../JobCard'
import './index.css'

const JobsList = ({jobs, isLoading, isError}) => {
  if (isLoading) return <p>Loading...</p>
  if (isError) return <p>Something went wrong</p>
  if (jobs.length === 0) return <p>No Jobs Found</p>

  return (
    <ul className="jobs-list">
      {jobs.map(each => (
        <JobCard key={each.id} job={each} />
      ))}
    </ul>
  )
}

export default JobsList
