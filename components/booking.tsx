"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { dateLabel, studioServices, timeSlots, upcomingDates } from "@/lib/studio";

const fullDate = { weekday: "long", month: "long", day: "numeric" } as const;

export function Booking() {
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState(studioServices[0].id);
  const [dates, setDates] = useState<ReturnType<typeof upcomingDates>>([]);
  const [week, setWeek] = useState(0);
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");
  const [customer, setCustomer] = useState({ name: "", email: "" });
  const titleRef = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const service = studioServices.find(({ id }) => id === serviceId) ?? studioServices[0];
  const slots = day ? timeSlots(day, service) : [];
  const weekDates = dates.slice(week * 7, (week + 1) * 7);
  useEffect(() => { setDates(upcomingDates()); }, []);

  function goTo(next: number) {
    setError("");
    setStep(next);
    titleRef.current?.focus();
  }

  function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (customer.name.trim().length < 2) {
      setError("Enter a sample name with at least two characters.");
      return;
    }
    if (!upcomingDates().some(({ value }) => value === day) || !slots.includes(time)) {
      setDay("");
      setTime("");
      goTo(1);
      setError("Select an available date and time again.");
      return;
    }
    setCustomer({ name: "", email: "" });
    goTo(3);
  }

  return <section className="demo-section demo-booking" id="book"><div className="demo-wrap booking-layout">
    <div><span className="demo-kicker">Appointments</span><h2 ref={titleRef} tabIndex={-1}>Book a little time for yourself.</h2>
      <p>Try the booking flow using sample details. This is a demo and no appointment or payment will be made.</p>
      {step > 0 && <div className="booking-summary"><CalendarDays size={21} /><div><strong>{service.name}</strong>
        <p>{service.specialist} · ${service.price} · {service.duration} min</p>
        {day && time && <p>{dateLabel(day, fullDate)} at {time}</p>}</div></div>}
    </div>
    <div className="booking-panel">
      {step < 3 && <ol className="booking-progress" aria-label="Booking steps">{["Service", "Date & time", "Details"].map((label, index) =>
        <li key={label} aria-current={step === index ? "step" : undefined}><span>{index < step ? <Check size={13} /> : index + 1}</span>{label}</li>)}</ol>}
      <AnimatePresence initial={false} mode="wait">
        <motion.div key={step} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -4 }} transition={{ duration: reduce ? 0 : 0.16 }}>
          {step === 0 && <><h3>Choose a service</h3>
            <fieldset className="booking-options"><legend className="sr-only">Service</legend>{studioServices.map((item) =>
              <label key={item.id}><input type="radio" name="service" checked={serviceId === item.id} onChange={() => {
                setServiceId(item.id); setDay(""); setTime("");
              }} /><span><strong>{item.name}</strong><small>{item.specialist} · {item.duration} min</small></span><b>${item.price}</b></label>)}</fieldset>
            <button className="demo-button" type="button" onClick={() => goTo(1)}>Choose date & time <ArrowRight size={17} /></button></>}
          {step === 1 && <><h3>Choose a date & time</h3>
            <div className="booking-calendar-head">
              <button type="button" aria-label="Previous week" disabled={week === 0} onClick={() => setWeek(week - 1)}><ChevronLeft size={19} /></button>
              <strong>{weekDates.length > 0 && dateLabel(weekDates[0].value, { month: "long", year: "numeric" })}</strong>
              <button type="button" aria-label="Next week" disabled={week === 2} onClick={() => setWeek(week + 1)}><ChevronRight size={19} /></button>
            </div>
            <div className="booking-dates" role="group" aria-label="Appointment date">{weekDates.map((date) =>
              <button key={date.value} type="button" disabled={date.day < 2} aria-pressed={day === date.value} aria-label={dateLabel(date.value, fullDate)}
                onClick={() => { setDay(date.value); setTime(""); }}>
                <small>{dateLabel(date.value, { weekday: "short" })}</small><strong>{Number(date.value.slice(-2))}</strong>
              </button>)}</div>
            <p className="booking-help">{day ? `Times for ${dateLabel(day, fullDate)} (studio local time)` : "Select a date to see available times. The studio is closed Sun–Mon."}</p>
            {day && <motion.div key={day} className="booking-times" role="group" aria-label="Appointment time"
              initial={reduce ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}>
              {slots.map((slot) => <button key={slot} type="button" aria-pressed={time === slot} onClick={() => setTime(slot)}>{slot}</button>)}</motion.div>}
            {error && <p role="alert" className="booking-error">{error}</p>}
            <div className="booking-actions"><button type="button" className="booking-back" onClick={() => goTo(0)}><ArrowLeft size={16} /> Back</button>
              <button type="button" className="demo-button" disabled={!day || !time} onClick={() => goTo(2)}>Continue <ArrowRight size={17} /></button></div></>}
          {step === 2 && <form className="booking-details" onSubmit={confirm}><h3>Enter sample details</h3>
            <label>Full name<input value={customer.name} onChange={(event) => setCustomer({ ...customer, name: event.target.value })} placeholder="Alex Morgan" autoComplete="off" required minLength={2} maxLength={100} /></label>
            <label>Email address<input value={customer.email} onChange={(event) => setCustomer({ ...customer, email: event.target.value })} type="email" placeholder="alex@example.com" autoComplete="off" required maxLength={254} /></label>
            <p className="booking-help">These details stay in this demo and are cleared when you confirm.</p>
            {error && <p role="alert" className="booking-error">{error}</p>}
            <div className="booking-actions"><button type="button" className="booking-back" onClick={() => goTo(1)}><ArrowLeft size={16} /> Back</button>
              <button className="demo-button" type="submit">Confirm demo booking <Check size={17} /></button></div>
          </form>}
          {step === 3 && <div className="booking-success"><span><Check size={26} /></span><h3>Demo booking complete</h3>
            <p>Your sample appointment for {service.name.toLowerCase()} with {service.specialist} is set for {dateLabel(day, fullDate)} at {time}.</p>
            <p>No appointment was made and no email was sent.</p>
            <button className="demo-button" type="button" onClick={() => { setDay(""); setTime(""); setWeek(0); goTo(0); }}>Try another booking <ArrowRight size={17} /></button>
          </div>}
        </motion.div>
      </AnimatePresence>
    </div>
  </div></section>;
}
