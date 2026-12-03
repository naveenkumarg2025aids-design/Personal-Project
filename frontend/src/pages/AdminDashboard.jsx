
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../component/api'

function AdminDashboard() {

    const [customers, setCustomers] = useState([])
    const [isAuthorized, setIsAuthorized] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        const getCustomers = async () => {
            try {
                const response = await API.get('/api/customers')
                setCustomers(response.data.customers)
                setIsAuthorized(true)
            } catch (error) {
                console.log(error)
                if (error.response?.status === 401 || error.response?.status === 403) {
                    navigate('/login', { replace: true })
                }
            }
        }

        getCustomers()
    }, [navigate])

    if (!isAuthorized) {
        return null
    }
    

    return (
        <section>
            <h1>Admin Dashboard</h1>

            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Date of Birth</th>
                        <th>License Number</th>
                    </tr>
                </thead>

                <tbody>
                    {customers.map((customer) => (
                        <tr key={customer._id}>
                            <td>{customer.name}</td>
                            <td>{customer.email}</td>
                            <td>{customer.phone}</td>
                            <td>{customer.dateOfBirth}</td>
                            <td>{customer.licenseNumber}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    )
}

export default AdminDashboard
