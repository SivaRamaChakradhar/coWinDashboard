import {Component} from 'react'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import VaccinationCoverage from '../VaccinationCoverage'
import VaccinationByGender from '../VaccinationByGender'
import VaccinationByAge from '../VaccinationByAge'
import './index.css'

const apiStatusConstants = {
  INITIAL: 'initial',
  SUCCESS: 'success',
  FAILURE: 'failure',
  LOADING: 'loading',
}

class CowinDashboard extends Component {
  state = {
    apiData: {},
    apiStatus: apiStatusConstants.INITIAL,
  }

  componentDidMount = async () => {
    this.setState({apiStatus: apiStatusConstants.LOADING})

    try {
      const response = await fetch(
        'https://apis.ccbp.in/covid-vaccination-data',
      )

      if (!response.ok) {
        throw new Error('Failed to fetch data')
      }

      const data = await response.json()

      const updatedData = {
        last7DaysVaccination: data.last_7_days_vaccination.map(each => ({
          vaccineDate: each.vaccine_date,
          dose1: each.dose_1,
          dose2: each.dose_2,
        })),
        vaccinationByAge: data.vaccination_by_age.map(each => ({
          age: each.age,
          count: each.count,
        })),
        vaccinationByGender: data.vaccination_by_gender.map(each => ({
          gender: each.gender,
          count: each.count,
        })),
      }

      this.setState({
        apiData: updatedData,
        apiStatus: apiStatusConstants.SUCCESS,
      })
    } catch (error) {
      this.setState({apiStatus: apiStatusConstants.FAILURE})
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height={80} width={80} />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-bg">
      <img
        className="failure-img"
        alt="failure view"
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
      />
      <h1 className="failure-description">Something went wrong</h1>
    </div>
  )

  renderContent = () => {
    const {apiData, apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.LOADING:
        return this.renderLoader()
      case apiStatusConstants.SUCCESS:
        return (
          <>
            <VaccinationCoverage
              vaccineCoverage={apiData.last7DaysVaccination}
            />
            <VaccinationByGender
              vaccinationByGender={apiData.vaccinationByGender}
            />
            <VaccinationByAge vaccinationByAge={apiData.vaccinationByAge} />
          </>
        )
      case apiStatusConstants.FAILURE:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="cowin-background">
        <div className="website-logo-container">
          <div className="header">
            <img
              className="image"
              src="https://assets.ccbp.in/frontend/react-js/cowin-logo.png"
              alt="website logo"
            />
            <h1 className="dashboardHeading">Co-WIN</h1>
          </div>
          <h1 className="description">CoWIN Vaccination in India</h1>
        </div>

        {this.renderContent()}
      </div>
    )
  }
}

export default CowinDashboard
