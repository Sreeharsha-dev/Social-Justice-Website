"use client"

import {
  IndianRupee,
  Heart,
  Users,
  Building,
  User,
  Mail,
  Phone,
  Home,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  PRESET_DONATION_AMOUNTS,
  useDonation,
  type DonationType,
} from "@/hooks/use-donation"
import { HandUnderline, CraftTape, CraftStamp } from "@/components/handmade-marks"

export default function DonatePage() {
  const {
    step,
    donationType,
    setDonationType,
    donationAmount,
    customAmount,
    donorInfo,
    errors,
    isSubmitting,
    getActualAmount,
    handleDonorInfoChange,
    handleCustomAmountChange,
    handleSelectPresetAmount,
    goToStepOne,
    goToStepTwo,
    handleSubmit,
  } = useDonation()

  const actualAmount = getActualAmount()

  return (
    <main className="min-h-screen pt-16 md:pt-[78px]">
      <header className="py-14 md:py-20 bg-surface-subtle khadi-ruled border-b border-border">
        <div className="container mx-auto">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="type-overline text-cta-text">
                Support Our Work
              </p>
              <CraftStamp className="text-base">Direct Relief · Razorpay</CraftStamp>
            </div>
            <h1 className="type-h1 text-foreground mb-6">
              Make a{" "}
              <span className="relative inline-block">
                <span>Donation</span>
                <HandUnderline immediate durationMs={920} className="absolute -bottom-2 left-0 w-full" />
              </span>
            </h1>
            <p className="type-lead text-muted-foreground prose-measure">
              Your contribution directly funds pro bono legal aid, student academic kits, legal literacy workshops, and
              community welfare initiatives across India.
            </p>
          </div>
        </div>
      </header>

      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Main Featured Donation Dossier */}
            <div className="lg:col-span-8 relative pt-2">
              <CraftTape position="top-left" />
              <CraftTape position="top-right" />
              <div className="craft-card-featured overflow-hidden">
                <div className="p-6 sm:p-8 border-b border-dashed border-border-strong/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="type-hand text-cta-text text-lg mb-0.5">Contribution Slip</p>
                    <h2 className="type-h3 text-card-foreground">
                      Donation Details
                    </h2>
                    <p className="type-caption text-muted-foreground mt-1">
                      {step === 1
                        ? "Step 1 of 2 · Choose your donation frequency and amount"
                        : "Step 2 of 2 · Complete your donor details for receipt and checkout"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono tabular-figures text-muted-foreground bg-surface-subtle px-3 py-2 rounded-organic-sm border border-border">
                    <span className={step === 1 ? "text-cta-text font-semibold" : ""}>01 Amount</span>
                    <span aria-hidden="true">/</span>
                    <span className={step === 2 ? "text-cta-text font-semibold" : ""}>02 Details</span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  {step === 1 ? (
                    <div key="step-1" className="page-transition-enter space-y-8">
                      <div>
                        <Label className="text-sm font-semibold text-foreground mb-3 block">
                          Donation Frequency
                        </Label>
                        <Tabs
                          value={donationType}
                          onValueChange={(val) => setDonationType(val as DonationType)}
                          className="w-full"
                        >
                          <TabsList className="grid w-full grid-cols-2 h-12 bg-surface-subtle border border-border-strong rounded-organic-sm p-1">
                            <TabsTrigger value="oneTime" className="min-h-[40px] text-sm font-semibold rounded-organic-sm">
                              One-time
                            </TabsTrigger>
                            <TabsTrigger value="monthly" className="min-h-[40px] text-sm font-semibold rounded-organic-sm">
                              Monthly
                            </TabsTrigger>
                          </TabsList>
                        </Tabs>
                      </div>

                      <div>
                        <Label className="text-sm font-semibold text-foreground mb-3 block">
                          Select Amount (INR)
                        </Label>
                        <RadioGroup
                          value={donationAmount}
                          onValueChange={handleSelectPresetAmount}
                          className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4"
                        >
                          {PRESET_DONATION_AMOUNTS.map((amount) => (
                            <div key={amount} className="relative">
                              <RadioGroupItem
                                value={amount}
                                id={`amount-${amount}`}
                                className="peer sr-only"
                              />
                              <Label
                                htmlFor={`amount-${amount}`}
                                className="flex min-h-[86px] cursor-pointer flex-col items-center justify-center rounded-organic-md border-2 border-border-strong bg-background p-4 text-foreground transition-[transform,background-color,border-color,box-shadow] duration-fast hover:bg-secondary/70 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-highlight peer-data-[state=checked]:text-highlight-foreground peer-data-[state=checked]:shadow-card"
                              >
                                <span className="font-serif tabular-figures text-2xl font-semibold">
                                  ₹{Number(amount).toLocaleString("en-IN")}
                                </span>
                                <span className="text-xs opacity-80 mt-1">
                                  {donationType === "monthly" ? "per month" : "one-time"}
                                </span>
                              </Label>
                            </div>
                          ))}

                          <div className="relative">
                            <RadioGroupItem value="custom" id="amount-custom" className="peer sr-only" />
                            <Label
                              htmlFor="amount-custom"
                              className="flex min-h-[86px] cursor-pointer flex-col items-center justify-center rounded-organic-md border-2 border-dashed border-border-strong bg-background p-3 text-foreground transition-[transform,background-color,border-color,box-shadow] duration-fast hover:bg-secondary/70 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-highlight peer-data-[state=checked]:text-highlight-foreground peer-data-[state=checked]:shadow-card"
                            >
                              <div className="flex items-center justify-center w-full gap-1">
                                <IndianRupee className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />
                                <Input
                                  type="text"
                                  inputMode="decimal"
                                  aria-label="Custom donation amount in INR"
                                  placeholder="Custom"
                                  value={customAmount}
                                  onChange={handleCustomAmountChange}
                                  onFocus={() => handleSelectPresetAmount("custom")}
                                  className="h-9 w-full border-0 bg-transparent p-0 text-center font-serif tabular-figures text-xl font-semibold focus-visible:ring-0 focus-visible:ring-offset-0"
                                />
                              </div>
                              <span className="text-xs opacity-80 mt-1">Custom amount</span>
                            </Label>
                          </div>
                        </RadioGroup>

                        {errors.amount && (
                          <p role="alert" className="text-sm font-medium text-destructive mt-3">
                            {errors.amount}
                          </p>
                        )}
                      </div>
                    </div>
                  ) : (
                    <form
                      key="step-2"
                      id="donor-info-form"
                      onSubmit={handleSubmit}
                      noValidate
                      className="page-transition-enter space-y-6"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <div className="relative">
                            <User
                              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                              aria-hidden="true"
                            />
                            <Input
                              id="firstName"
                              name="firstName"
                              value={donorInfo.firstName}
                              onChange={handleDonorInfoChange}
                              placeholder="First name"
                              className="min-h-[44px] pl-10 bg-background border-border-strong rounded-organic-sm"
                              aria-invalid={!!errors.firstName}
                              required
                            />
                          </div>
                          {errors.firstName && (
                            <p role="alert" className="text-xs font-medium text-destructive">
                              {errors.firstName}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <div className="relative">
                            <User
                              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                              aria-hidden="true"
                            />
                            <Input
                              id="lastName"
                              name="lastName"
                              value={donorInfo.lastName}
                              onChange={handleDonorInfoChange}
                              placeholder="Last name"
                              className="min-h-[44px] pl-10 bg-background border-border-strong rounded-organic-sm"
                              aria-invalid={!!errors.lastName}
                              required
                            />
                          </div>
                          {errors.lastName && (
                            <p role="alert" className="text-xs font-medium text-destructive">
                              {errors.lastName}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address</Label>
                          <div className="relative">
                            <Mail
                              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                              aria-hidden="true"
                            />
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              value={donorInfo.email}
                              onChange={handleDonorInfoChange}
                              placeholder="name@example.com"
                              className="min-h-[44px] pl-10 bg-background border-border-strong rounded-organic-sm"
                              aria-invalid={!!errors.email}
                              required
                            />
                          </div>
                          {errors.email && (
                            <p role="alert" className="text-xs font-medium text-destructive">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <div className="relative">
                            <Phone
                              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                              aria-hidden="true"
                            />
                            <Input
                              id="phone"
                              name="phone"
                              type="tel"
                              value={donorInfo.phone}
                              onChange={handleDonorInfoChange}
                              placeholder="+91 98765 43210"
                              className="min-h-[44px] pl-10 bg-background border-border-strong rounded-organic-sm"
                              aria-invalid={!!errors.phone}
                              required
                            />
                          </div>
                          {errors.phone && (
                            <p role="alert" className="text-xs font-medium text-destructive">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="address">Street Address</Label>
                        <div className="relative">
                          <Home
                            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                            aria-hidden="true"
                          />
                          <Input
                            id="address"
                            name="address"
                            value={donorInfo.address}
                            onChange={handleDonorInfoChange}
                            placeholder="House number and street name"
                            className="min-h-[44px] pl-10 bg-background border-border-strong rounded-organic-sm"
                            aria-invalid={!!errors.address}
                            required
                          />
                        </div>
                        {errors.address && (
                          <p role="alert" className="text-xs font-medium text-destructive">
                            {errors.address}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="city">City</Label>
                          <Input
                            id="city"
                            name="city"
                            value={donorInfo.city}
                            onChange={handleDonorInfoChange}
                            placeholder="Tirupati"
                            className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                            aria-invalid={!!errors.city}
                            required
                          />
                          {errors.city && (
                            <p role="alert" className="text-xs font-medium text-destructive">
                              {errors.city}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="state">State</Label>
                          <Input
                            id="state"
                            name="state"
                            value={donorInfo.state}
                            onChange={handleDonorInfoChange}
                            placeholder="Andhra Pradesh"
                            className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                            aria-invalid={!!errors.state}
                            required
                          />
                          {errors.state && (
                            <p role="alert" className="text-xs font-medium text-destructive">
                              {errors.state}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="zipCode">PIN Code</Label>
                          <Input
                            id="zipCode"
                            name="zipCode"
                            value={donorInfo.zipCode}
                            onChange={handleDonorInfoChange}
                            placeholder="517501"
                            className="min-h-[44px] bg-background border-border-strong rounded-organic-sm font-mono tabular-figures"
                            aria-invalid={!!errors.zipCode}
                            required
                          />
                          {errors.zipCode && (
                            <p role="alert" className="text-xs font-medium text-destructive">
                              {errors.zipCode}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="country">Country</Label>
                          <Input
                            id="country"
                            name="country"
                            value={donorInfo.country}
                            onChange={handleDonorInfoChange}
                            placeholder="India"
                            className="min-h-[44px] bg-background border-border-strong rounded-organic-sm"
                            aria-invalid={!!errors.country}
                            required
                          />
                          {errors.country && (
                            <p role="alert" className="text-xs font-medium text-destructive">
                              {errors.country}
                            </p>
                          )}
                        </div>
                      </div>
                    </form>
                  )}
                </div>

                <div className="px-6 py-5 sm:px-8 border-t border-dashed border-border-strong/70 bg-surface-subtle flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  {step === 2 ? (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={goToStepOne}
                      disabled={isSubmitting}
                      className="min-h-[44px] craft-button-outline bg-card"
                    >
                      <ArrowLeft className="h-4 w-4 mr-2" aria-hidden="true" />
                      Back to Amount
                    </Button>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                      <ShieldCheck className="h-4 w-4 text-secondary-brand shrink-0" aria-hidden="true" />
                      Secured via Razorpay India
                    </span>
                  )}

                  {step === 1 ? (
                    <Button
                      type="button"
                      onClick={goToStepTwo}
                      disabled={donationAmount === "custom" && actualAmount < 1}
                      className="min-h-[46px] px-7 craft-button bg-cta text-cta-foreground hover:bg-cta-hover active:bg-cta-active font-semibold"
                    >
                      Continue
                      <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" />
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      form="donor-info-form"
                      disabled={isSubmitting}
                      className="min-h-[46px] px-7 craft-button bg-cta text-cta-foreground hover:bg-cta-hover active:bg-cta-active font-semibold"
                    >
                      {isSubmitting ? "Processing..." : "Proceed to Payment"}
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Summary & Impact Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <div className="craft-card p-6">
                <p className="type-hand text-cta-text mb-1">Receipt Preview</p>
                <h2 className="type-h4 text-card-foreground mb-5">
                  Donation Summary
                </h2>
                <dl className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-muted-foreground">Frequency</dt>
                    <dd className="font-medium text-foreground">
                      {donationType === "oneTime" ? "One-time" : "Monthly"}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-muted-foreground">Amount</dt>
                    <dd className="font-mono tabular-figures font-semibold text-foreground">
                      ₹{actualAmount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </dd>
                  </div>
                  <div className="pt-4 border-t border-dashed border-border-strong/70 flex items-center justify-between">
                    <dt className="font-semibold text-foreground">Total</dt>
                    <dd className="font-serif tabular-figures text-2xl font-semibold text-primary">
                      ₹{actualAmount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </dd>
                  </div>
                </dl>
                {donationType === "monthly" && (
                  <p className="craft-note px-3.5 py-2.5 text-xs mt-4 leading-relaxed">
                    You will be billed ₹{actualAmount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} monthly until canceled.
                  </p>
                )}
              </div>

              <div className="craft-card p-6 space-y-5 bg-surface-subtle">
                <div className="flex items-start gap-3">
                  <Heart className="h-5 w-5 text-cta-text shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-base font-semibold text-foreground">Your Impact</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                      Funds free legal consultations, educational kits for students, and public legal literacy camps.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-dashed border-border-strong/60 flex items-start gap-3">
                  <Users className="h-5 w-5 text-secondary-brand shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-base font-semibold text-foreground">Who We Help</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                      Directly supports underprivileged families, students, elderly residents, and citizens seeking
                      fair legal recourse.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-dashed border-border-strong/60 flex items-start gap-3">
                  <Building className="h-5 w-5 text-secondary-brand shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-base font-semibold text-foreground">Registered Non-Profit</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                      The Social Justice &amp; Legal Rights Forum is a registered charitable, non-political society in
                      India.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}
