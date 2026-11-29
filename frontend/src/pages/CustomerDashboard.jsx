import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import API from '../component/api'

function CustomerDashboard() {
  const location = useLocation()
  const userdata = location.state

  useEffect(() => {
    async function checkEndpoint() {
      try {
        const response = await API.get('/api/get')
        console.log('success')
        console.log(response.data)
      } catch (error) {
        console.log(error)
      }
    }

    checkEndpoint()
  }, [])

  return (
    <section>
      <h1 className="mb-3 text-2xl font-semibold text-gray-900">
        Customer Dashboard
      </h1>
      <p className="mb-5 text-base text-gray-700">
        Welcome to the Bike Rental System.
      </p>
      {userdata && (
        <div className="text-base text-gray-700">
          <p>Name: {userdata.name}</p>
          <p>Email: {userdata.email}</p>
        </div>
      )}

    </section>
  )
}

export default CustomerDashboard
