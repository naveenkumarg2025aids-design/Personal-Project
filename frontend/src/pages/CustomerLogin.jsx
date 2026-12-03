import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../component/api'

function CustomerLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  function handleChange(event) {
    if (event.target.name === 'email') {
      setEmail(event.target.value)
    } else {
      setPassword(event.target.value)
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      const response = await API.post('/api/auth/login', {
        email,
        password
      })
      if (response.data.success === true) {
        localStorage.setItem('token', response.data.token)
        alert('Login successful')
        if (response.data.customer.role === 'customer') {
          navigate('/dashboard')
        } else if (response.data.customer.role === 'admin') {
          navigate('/admin-dashboard')
        } else {
          alert('Invalid role')
        }
      }
    } catch (error) {
      console.log(error)
      alert('Login failed. Please check your credentials.')
    }
  }

  return (
    <section className="w-full max-w-sm">
      <h1 className="mb-2 text-2xl font-semibold text-gray-900">
        Bike Rental System
      </h1>
      <p className="mb-6 text-base text-gray-700">
        Customer Login
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="email"
            className="mb-1 block text-sm text-gray-800"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={handleChange}
            className="w-full rounded border border-gray-400 px-3 py-2 text-base outline-none focus:border-blue-600"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1 block text-sm text-gray-800"
          >
            Password.
          </label>
          <input
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={handleChange}
            className="w-full rounded border border-gray-400 px-3 py-2 text-base outline-none focus:border-blue-600"
          />
        </div>

        <button
          type="submit"
          className="rounded bg-blue-600 px-5 py-2 text-base text-white hover:bg-blue-700"
        >
          Login
        </button>
      </form>
    </section>
  )
}

export default CustomerLogin
