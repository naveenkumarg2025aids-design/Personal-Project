import { useLocation } from 'react-router-dom'

function CustomerDashboard() {
  const location = useLocation()
  const userdata = location.state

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
          <p>Phone: {userdata.phone}</p>
          <p>Date of Birth: {userdata.dateOfBirth}</p>
          <p>License Number: {userdata.licenseNumber}</p>
        </div>
      )}

    </section>
  )
}

export default CustomerDashboard
