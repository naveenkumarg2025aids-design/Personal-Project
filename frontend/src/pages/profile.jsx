import { useEffect, useState } from 'react'
import API from '../component/api'

function Profile() {
  const [customer, setCustomer] = useState({})

  useEffect(() => {
    const getCustomer = async () => {
      try {
        const token = localStorage.getItem('token')
        const response = await API.get('/api/users/getCustomerById', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        if (response.data.success === true) {
          setCustomer(response.data.data)
        }
      } catch (error) {
        console.log(error.message)
      }
    }
    getCustomer()
  }, [])

  return (
    <section>
      <h1>My Profile</h1>
      <div>
        <p>Name: {customer.name}</p>
        <p>Email: {customer.email}</p>
        <p>Phone: {customer.phone}</p>
        <p>Date of Birth: {customer.dateOfBirth}</p>
        <p>License Number: {customer.licenseNumber}</p>
      </div>
    </section>
  )
}

export default Profile
