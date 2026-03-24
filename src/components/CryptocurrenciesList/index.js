// Write your JS code here
import CryptocurrencyItem from '../CryptocurrencyItem'
import './index.css'

const CryptocurrenciesList = props => {
  const {cryptocurrenciesData} = props

  return (
    <div className="list-container">
      <div className="list-header">
        <p>Coin Type</p>
        <div className="values-container">
          <p>USD</p>
          <p>EURO</p>
        </div>
      </div>

      <ul>
        {cryptocurrenciesData.map(each => (
          <CryptocurrencyItem key={each.id} details={each} />
        ))}
      </ul>
    </div>
  )
}

export default CryptocurrenciesList