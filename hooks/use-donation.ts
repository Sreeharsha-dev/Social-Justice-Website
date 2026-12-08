"use client"

import type React from "react"
import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

export type DonationType = "oneTime" | "monthly"

export interface DonorInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface DonationValidationErrors {
  amount?: string
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  address?: string
  city?: string
  state?: string
  zipCode?: string
  country?: string
}

export const PRESET_DONATION_AMOUNTS = ["500", "1000", "2000", "5000", "10000"] as const

interface RazorpaySuccessResponse {
  razorpay_order_id: string
  razorpay_payment_id: string
  razorpay_signature: string
}

interface RazorpayOptions {
  key: string | undefined
  amount: number
  currency: string
  name: string
  description: string
  order_id: string
  prefill: {
    name: string
    email: string
    contact: string
  }
  notes: Record<string, string>
  theme: {
    color: string
  }
  handler: (response: RazorpaySuccessResponse) => Promise<void>
  modal: {
    ondismiss: () => void
  }
}

interface RazorpayInstance {
  open: () => void
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => RazorpayInstance
  }
}

const initialDonorInfo: DonorInfo = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  zipCode: "",
  country: "India",
}

function resolveCheckoutThemeColor(): string {
  if (typeof window === "undefined") return "rgb(24, 49, 128)"
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim()
  if (!raw) return "rgb(24, 49, 128)"
  return `hsl(${raw})`
}

export function useDonation() {
  const router = useRouter()
  const { toast } = useToast()

  const [step, setStep] = useState<1 | 2>(1)
  const [donationType, setDonationType] = useState<DonationType>("oneTime")
  const [donationAmount, setDonationAmount] = useState<string>("1000")
  const [customAmount, setCustomAmount] = useState<string>("")
  const [donorInfo, setDonorInfo] = useState<DonorInfo>(initialDonorInfo)
  const [errors, setErrors] = useState<DonationValidationErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [scriptLoaded, setScriptLoaded] = useState(false)

  useEffect(() => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]',
    )
    if (existingScript) {
      setScriptLoaded(true)
      return
    }

    const script = document.createElement("script")
    script.src = "https://checkout.razorpay.com/v1/checkout.js"
    script.async = true
    script.onload = () => setScriptLoaded(true)
    document.body.appendChild(script)

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script)
      }
    }
  }, [])

  const getActualAmount = useCallback((): number => {
    if (donationAmount === "custom") {
      const parsed = Number.parseFloat(customAmount)
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
    }
    const parsed = Number.parseFloat(donationAmount)
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
  }, [donationAmount, customAmount])

  const handleDonorInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setDonorInfo((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9.]/g, "")
    setCustomAmount(value)
    setDonationAmount("custom")
    setErrors((prev) => ({ ...prev, amount: undefined }))
  }

  const handleSelectPresetAmount = (value: string) => {
    setDonationAmount(value)
    setErrors((prev) => ({ ...prev, amount: undefined }))
  }

  const validateStepOne = (): boolean => {
    const amount = getActualAmount()
    if (amount < 1) {
      setErrors({ amount: "Please enter a valid donation amount of at least ₹1." })
      return false
    }
    setErrors({})
    return true
  }

  const validateStepTwo = (): boolean => {
    const nextErrors: DonationValidationErrors = {}
    if (!donorInfo.firstName.trim()) nextErrors.firstName = "First name is required."
    if (!donorInfo.lastName.trim()) nextErrors.lastName = "Last name is required."
    if (!donorInfo.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorInfo.email)) {
      nextErrors.email = "Please enter a valid email address."
    }
    if (!donorInfo.phone.trim()) nextErrors.phone = "Phone number is required."
    if (!donorInfo.address.trim()) nextErrors.address = "Street address is required."
    if (!donorInfo.city.trim()) nextErrors.city = "City is required."
    if (!donorInfo.state.trim()) nextErrors.state = "State is required."
    if (!donorInfo.zipCode.trim()) nextErrors.zipCode = "PIN code is required."
    if (!donorInfo.country.trim()) nextErrors.country = "Country is required."

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const goToStepTwo = () => {
    if (validateStepOne()) {
      setStep(2)
    }
  }

  const goToStepOne = () => {
    setErrors({})
    setStep(1)
  }

  const createRazorpayOrder = async (amount: number) => {
    const response = await fetch("/api/payment/create-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount,
        currency: "INR",
        receipt: `donation_${Date.now()}`,
      }),
    })

    if (!response.ok) {
      throw new Error("Failed to create payment order")
    }

    return await response.json()
  }

  const verifyPayment = async (paymentData: RazorpaySuccessResponse) => {
    const response = await fetch("/api/payment/verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(paymentData),
    })

    if (!response.ok) {
      throw new Error("Payment verification failed")
    }

    return await response.json()
  }

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()

    if (!validateStepOne()) {
      setStep(1)
      return
    }

    if (!validateStepTwo()) {
      toast({
        title: "Missing Donor Information",
        description: "Please complete all required donor fields before continuing.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      const amount = getActualAmount()
      const orderData = await createRazorpayOrder(amount)

      if (!window.Razorpay) {
        throw new Error("Payment gateway script is unavailable")
      }

      const options: RazorpayOptions = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Social Justice Forum",
        description: `${donationType === "oneTime" ? "One-time" : "Monthly"} Donation`,
        order_id: orderData.orderId,
        prefill: {
          name: `${donorInfo.firstName} ${donorInfo.lastName}`,
          email: donorInfo.email,
          contact: donorInfo.phone,
        },
        notes: {
          address: donorInfo.address,
          city: donorInfo.city,
          state: donorInfo.state,
          zipCode: donorInfo.zipCode,
          country: donorInfo.country,
          donationType,
        },
        theme: {
          color: resolveCheckoutThemeColor(),
        },
        handler: async (response: RazorpaySuccessResponse) => {
          try {
            await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            })

            toast({
              title: "Donation Successful",
              description: "Thank you for your generous contribution.",
            })

            const params = new URLSearchParams({
              tx: response.razorpay_payment_id,
              amount: String(amount),
              type: donationType,
            })
            router.push(`/donate/thank-you?${params.toString()}`)
          } catch {
            toast({
              title: "Payment Verification Failed",
              description: "Please contact support if the amount was deducted.",
              variant: "destructive",
            })
            setIsSubmitting(false)
          }
        },
        modal: {
          ondismiss: () => {
            setIsSubmitting(false)
          },
        },
      }

      const razorpay = new window.Razorpay(options)
      razorpay.open()
    } catch {
      toast({
        title: "Payment Failed",
        description: "Unable to initialize Razorpay payment. Please check gateway configuration or try again.",
        variant: "destructive",
      })
      setIsSubmitting(false)
    }
  }

  return {
    step,
    donationType,
    setDonationType,
    donationAmount,
    customAmount,
    donorInfo,
    errors,
    isSubmitting,
    scriptLoaded,
    getActualAmount,
    handleDonorInfoChange,
    handleCustomAmountChange,
    handleSelectPresetAmount,
    goToStepOne,
    goToStepTwo,
    handleSubmit,
  }
}
