import {Component} from 'react'
import Loader from 'react-loader-spinner'
import TravelItem from '../TravelItem'
import './index.css'

class TravelGuide extends Component {
  state = {travelItems: [], isloading: true}

  componentDidMount() {
    this.getDetails()
  }

  getDetails = async () => {
    const travelGuidePackagesApiUrl = 'https://apis.ccbp.in/tg/packages'
    const options = {
      method: 'GET',
    }
    const response = await fetch(travelGuidePackagesApiUrl, options)
    const data = await response.json()
    const travelItems = data.packages.map(eachItem => ({
      id: eachItem.id,
      name: eachItem.name,
      imageUrl: eachItem.image_url,
      description: eachItem.description,
    }))
    this.setState({travelItems, isloading: false})
  }

  render() {
    const {travelItems, isloading} = this.state
    return (
      <div className="main">
        <h1 className="heading">Travel Guide</h1>
        {isloading ? (
          <div data-testid="loader">
            <Loader type="loader" color="#52bbf0" />
          </div>
        ) : (
          <ul className="main1">
            {travelItems.map(eachItem => (
              <TravelItem details={eachItem} key={eachItem.id} />
            ))}
          </ul>
        )}
      </div>
    )
  }
}

export default TravelGuide
