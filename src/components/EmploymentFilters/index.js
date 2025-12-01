import './index.css'

const EmploymentFilters = props => {
  const {employmentTypesList, selectedEmployment, onChangeEmployment} = props

  const onChangeCheckbox = event => {
    onChangeEmployment(event.target.value)
  }

  return (
    <div>
      <h1 className="filter-heading">Type of Employment</h1>
      <ul className="filter-list">
        {employmentTypesList.map(each => (
          <li key={each.employmentTypeId}>
            <input
              type="checkbox"
              id={each.employmentTypeId}
              value={each.employmentTypeId}
              checked={selectedEmployment.includes(each.employmentTypeId)}
              onChange={onChangeCheckbox}
            />
            <label htmlFor={each.employmentTypeId} className="emp-items">
              {each.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default EmploymentFilters
