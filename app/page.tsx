'use client'

import React, { useState } from 'react'
import { Check, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'

const Home = () => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0f14] 
      bg-[radial-gradient(circle_at_85%_85%,#ff6b2c_0%,transparent_40%),radial-gradient(circle_at_75%_30%,#0ea5a4_0%,transparent_45%),linear-gradient(135deg,#0b0f14_0%,#111827_40%,#0b0f14_100%)]">
      <main className="flex min-h-screen">
          
        <section className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center p-12 text-white">
          <div className='max-h-[500px] h-full flex flex-col justify-between items-center'>
            {/* Logo */}
            {/* <div className="flex items-center gap-2 mb-16">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-[#0ea5a4]"></div>
              </div>
              <span className="text-xl font-semibold">aps</span>
            </div> */}

            <div className='max-w-[600px]'>

            <h1 className="text-5xl font-bold mb-8 leading-tight">
              Expert level Cybersecurity<br />
              in <span className="text-primary">hours</span> not weeks.
            </h1>

            <div className="space-y-4 mb-12 ">
              <h2 className='text-xl font-bold mb-4'>
              What's included
              </h2>
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <p className="text-lg text-gray-200">
                  Effortlessly spider and map targets to uncover hidden security flaws
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <p className="text-lg text-gray-200">
                  Deliver high-quality, validated findings in hours, not weeks.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Check className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                <p className="text-lg text-gray-200">
                  Generate professional, enterprise-grade security reports automatically.
                </p>
              </div>
            </div>
            </div>

          <div className="w-full ">
            <div className='flex items-center gap-2'>

            <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className=" font-medium">Trustpilot</span>
            </div>
            <div className='mt-4 flex items-center gap-2'>

            <h4 className=" font-bold text-lg">Rated 4.5/5.0 </h4>
            <span className='text-gray-300 text-xs' >
            (100k+ reviews)
            </span>
            </div>
          </div>
          </div>

        </section>

        <section className="flex-1 lg:w-1/2 flex items-center justify-center p-4 md:p-8">
          <div className="w-full max-w-md bg-white   rounded-xl md:rounded-2xl shadow-2xl p-4 md:p-8 ">
            <div className='flex flex-col items-center justify-center'>

            <h2 className="text-4xl font-bold text-black mb-2">Sign up</h2>
            <p className=" mb-8">
              Already have an account?{' '}
              <a href="#" className="text-primary underline">Log in</a>
            </p>
            </div>

            <form className="space-y-5">
              <div>
                <Input
                  type="text"
                  placeholder="First name*"
                  className="w-full h-12 bg-white border-gray-300 text-gray-900 placeholder:text-gray-400"
                />
              </div>

              <div>
                <Input
                  type="text"
                  placeholder="Last name*"
                  className="w-full h-12 bg-white border-gray-300 text-gray-900 placeholder:text-gray-400"
                />
              </div>

              {/* Email */}
              <div>
                <Input
                  type="email"
                  placeholder="Email address*"
                  className="w-full h-12 bg-white border-gray-300 text-gray-900 placeholder:text-gray-400"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password (8+ characters)*"
                  className="w-full h-12 bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3">
                <Checkbox id="terms" className="mt-0.5" />
                <label htmlFor="terms" className="text-sm  leading-relaxed">
                  I agree to Aps's{' '}
                  <a href="#" className="text-blue-600 underline">Terms & Conditions</a>
                  {' '}and acknowledge the{' '}
                  <a href="#" className="text-blue-600 underline">Privacy Policy</a>.
                </label>
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-medium text-base rounded-full"
              >
                Create account
              </Button>
            </form>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <Button
                type="button"
                variant="outline"
                className="w-full h-12 bg-black text-white hover:bg-black/80 rounded-full"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
              </Button>

              <Button
                type="button"
                variant="outline"
                className="w-full h-12 bg-red-50 text-gray-700 hover:bg-gray-50 border-gray-300 rounded-full"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              </Button>

              <Button
                type="button"
                variant="outline"
                className="w-full h-12 bg-[#0078d4] text-white hover:bg-[#006cbe] border-[#0078d4] rounded-full"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fill="#F25022" d="M1 1h10v10H1z" />
                  <path fill="#00A4EF" d="M13 1h10v10H13z" />
                  <path fill="#7FBA00" d="M1 13h10v10H1z" />
                  <path fill="#FFB900" d="M13 13h10v10H13z" />
                </svg>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Home