'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { cn } from '@/lib/utils'

const schema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  date: z.string().min(1, 'Please select a date'),
  time: z.string().min(1, 'Please select a time'),
  guests: z.string().min(1, 'Please select number of guests'),
  occasion: z.string().optional(),
  requests: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

const times = ['5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM']
const occasions = ['Birthday', 'Anniversary', 'Proposal', 'Business Dinner', 'Date Night', 'Other']

export function ReservationForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>()

  const onSubmit = async (data: FormValues) => {
    const result = schema.safeParse(data)
    if (!result.success) return
    setStatus('loading')
    try {
      const res = await fetch('/api/reservation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error()
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  const fieldClass = (hasError: boolean) => cn(
    'w-full px-5 py-3.5 bg-[#1a1408] border text-sm text-[#f5f0e8] placeholder-[#5a4f38] outline-none transition-all duration-200',
    'focus:border-[#c8a84b]/60',
    hasError ? 'border-rose-800' : 'border-[#2e2416]'
  )

  if (status === 'success') {
    return (
      <div className="py-16 text-center border border-[#c8a84b]/20 bg-[#1a1408]">
        <div className="w-14 h-14 border border-[#c8a84b]/40 flex items-center justify-center mx-auto mb-5">
          <div className="w-2 h-2 rounded-full bg-[#c8a84b]" />
        </div>
        <h3 className="font-display text-2xl text-[#f5f0e8] mb-3">Request Received</h3>
        <p className="text-sm text-[#9a8c70] mb-6 max-w-xs mx-auto">
          Our reservations team will confirm your booking within 24 hours by email or phone.
        </p>
        <button onClick={() => setStatus('idle')} className="text-xs tracking-[0.3em] text-[#c8a84b] uppercase hover:text-[#e8d090] transition-colors">
          Make Another Reservation
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[9px] tracking-[0.3em] text-[#7a6530] uppercase mb-2">Full Name *</label>
          <input {...register('name')} placeholder="Jean Dupont" className={fieldClass(!!errors.name)} />
          {errors.name && <p className="mt-1.5 text-xs text-rose-500">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-[9px] tracking-[0.3em] text-[#7a6530] uppercase mb-2">Email Address *</label>
          <input {...register('email')} type="email" placeholder="your@email.com" className={fieldClass(!!errors.email)} />
          {errors.email && <p className="mt-1.5 text-xs text-rose-500">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-[9px] tracking-[0.3em] text-[#7a6530] uppercase mb-2">Phone Number</label>
        <input {...register('phone')} type="tel" placeholder="(212) 555-0000" className={fieldClass(false)} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-[9px] tracking-[0.3em] text-[#7a6530] uppercase mb-2">Date *</label>
          <input {...register('date')} type="date" className={cn(fieldClass(!!errors.date), 'cursor-pointer')} />
          {errors.date && <p className="mt-1.5 text-xs text-rose-500">{errors.date.message}</p>}
        </div>
        <div>
          <label className="block text-[9px] tracking-[0.3em] text-[#7a6530] uppercase mb-2">Time *</label>
          <select {...register('time')} className={cn(fieldClass(!!errors.time), 'cursor-pointer')}>
            <option value="">Select…</option>
            {times.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          {errors.time && <p className="mt-1.5 text-xs text-rose-500">{errors.time.message}</p>}
        </div>
        <div>
          <label className="block text-[9px] tracking-[0.3em] text-[#7a6530] uppercase mb-2">Guests *</label>
          <select {...register('guests')} className={cn(fieldClass(!!errors.guests), 'cursor-pointer')}>
            <option value="">Select…</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>)}
            <option value="9+">9+ (contact us)</option>
          </select>
          {errors.guests && <p className="mt-1.5 text-xs text-rose-500">{errors.guests.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-[9px] tracking-[0.3em] text-[#7a6530] uppercase mb-2">Special Occasion</label>
        <select {...register('occasion')} className={cn(fieldClass(false), 'cursor-pointer')}>
          <option value="">None</option>
          {occasions.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-[9px] tracking-[0.3em] text-[#7a6530] uppercase mb-2">Special Requests or Dietary Requirements</label>
        <textarea {...register('requests')} rows={3} placeholder="Allergies, dietary needs, accessibility, wine preferences…" className={cn(fieldClass(false), 'resize-none')} />
      </div>

      {status === 'error' && (
        <p className="text-sm text-rose-500 border border-rose-900/40 bg-rose-950/20 px-4 py-3">
          Something went wrong. Please call us directly at (212) 555-0180.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full py-4 bg-[#c8a84b] text-[#0c0a06] text-xs tracking-[0.3em] uppercase font-bold hover:bg-[#e8d090] transition-all duration-300 disabled:opacity-50"
      >
        {status === 'loading' ? 'Sending Request…' : 'Request Reservation'}
      </button>
    </form>
  )
}
