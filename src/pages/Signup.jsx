import { Link } from 'react-router-dom'
import { PawPrint } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Input from '../components/common/Input'
import Button from '../components/common/Button'

export default function Signup() {
  return (
    <>
      <Navbar />
      <main className="max-w-md mx-auto px-4 py-20">
        <h1 className="text-3xl font-bold mb-2 text-center flex items-center justify-center gap-2">
          Create an Account <PawPrint className="w-6 h-6 text-pink-500" strokeWidth={2} />
        </h1>
        <p className="text-gray-500 text-center mb-8">Join the MeowBnb family.</p>
        <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-4">
            <Input label="First Name" id="fname" type="text" placeholder="Jane" />
            <Input label="Last Name" id="lname" type="text" placeholder="Doe" />
          </div>
          <Input label="Email" id="email" type="email" placeholder="you@example.com" />
          <Input label="Password" id="password" type="password" placeholder="••••••••" />
          <Button type="submit" className="w-full">Create Account</Button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-meow-primary font-medium hover:underline">Log in</Link>
        </p>
      </main>
      <Footer />
    </>
  )
}
