// Write your JS code here
import './index.css'

const CryptocurrencyItem = props => {
  const {details} = props
  const {currency_name, currency_logo, usd_value, euro_value} = details

  return (
    <li className="item">
      <div className="coin-container">
        <img
          src={currency_logo}
          alt={currency_name}
          className="coin-logo"
        />
        <p>{currency_name}</p>
      </div>

      <div className="values">
        <p>{usd_value}</p>
        <p>{euro_value}</p>
      </div>
    </li>
  )
}

export default CryptocurrencyItem