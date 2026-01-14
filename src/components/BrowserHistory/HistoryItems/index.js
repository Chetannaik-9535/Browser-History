import './index.css'

const HistoryItems = props => {
  const {historyDetails, deleteUser} = props
  const {id, timeAccessed, logoUrl, title, domainUrl} = historyDetails

  const onDelete = () => {
    deleteUser(id)
  }

  return (
    <li className="Browse-history-card-container">
      <p className="time">{timeAccessed}</p>
      <img src={logoUrl} alt="domain logo" className="App-image" />
      <p className="description">{title}</p>
      <p className="domain-url">{domainUrl}</p>
      <button
        type="button"
        data-testid="delete"
        className="delete-button"
        onClick={onDelete}
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/delete-img.png"
          className="delete-icon"
          alt="delete"
        />
      </button>
    </li>
  )
}

export default HistoryItems

/*
  git config --global user.email naikc8468@gmail.com
    git config --global user.name Chetannaik-9535
     git remote add origin https://github.com/Chetannaik-9535/Browser-History.git
*/