
import { useEffect, useState } from 'react'
import API from '../component/api'

function AdminDashboard() {
    const [customers, setCustomers] = useState([])

    useEffect(() => {
        const getCustomers = async () => {
            try {
                const token = localStorage.getItem('token')
                const response = await API.get('/api/users/getCustomers', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                if (response.data.success === true) {
                    setCustomers(response.data.data)
                }
            } catch (error) {
                console.log(error.response.data)
            }
        }

        getCustomers()
    }, [])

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
