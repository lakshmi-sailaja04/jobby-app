import './index.css'

const SalaryFilters = props => {
  const {salaryRangesList, selectedSalary, onChangeSalary} = props

  const onChangeRadio = event => {
    onChangeSalary(event.target.value)
  }

  return (
    <div>
      <h1 className="filter-heading">Salary Range</h1>
      <ul className="filter-list">
        {salaryRangesList.map(each => (
          <li key={each.salaryRangeId}>
            <input
              type="radio"
              id={each.salaryRangeId}
              name="salary"
              value={each.salaryRangeId}
              checked={selectedSalary === each.salaryRangeId}
              onChange={onChangeRadio}
            />
            <label htmlFor={each.salaryRangeId} className="emp-items">
              {each.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SalaryFilters
