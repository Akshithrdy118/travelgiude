import './index.css'

const TravelItem = props => {
  const {details} = props
  const {name, imageUrl, description} = details
  return (
    <li className="list-item">
      <img src={imageUrl} alt={name} className="list-image" />
      <h1 className="list-heading">{name}</h1>
      <p className="list-paragrapg">{description}</p>
    </li>
  )
}

export default TravelItem
