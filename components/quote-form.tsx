"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { services, site } from "@/lib/site";

type FormState = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

const emptyForm: FormState = {
  name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
};

export function QuoteForm() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || !form.phone.trim() || !form.email.trim() || !form.service) {
      setError("Please add your name, phone, email, and the service you need.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className="rounded-2xl border border-lime/50 bg-lime/10 p-6"
        role="status"
        aria-live="polite"
      >
        <h3 className="text-xl font-semibold text-ink">Thanks, {form.name.trim()}.</h3>
        <p className="mt-2 text-sm leading-6 text-ink/80">
          We have your request for{" "}
          {services.find((item) => item.title === form.service)?.title ?? "service"}.
          Please call {site.phoneDisplay} or email {site.email} so we can confirm
          the details and schedule a visit.
        </p>
        <Button
          type="button"
          className="mt-5 h-11 bg-forest px-4 text-white hover:bg-forest/90"
          onClick={() => {
            setForm(emptyForm);
            setSubmitted(false);
          }}
        >
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            className="h-11 bg-white"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
            className="h-11 bg-white"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(event) => update("email", event.target.value)}
          className="h-11 bg-white"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="service">Service type</Label>
        <Select
          value={form.service || null}
          onValueChange={(value) => update("service", value ?? "")}
        >
          <SelectTrigger id="service" className="h-11 w-full bg-white">
            <SelectValue placeholder="Choose a service" />
          </SelectTrigger>
          <SelectContent align="start" alignItemWithTrigger={false}>
            {services.map((service) => (
              <SelectItem key={service.id} value={service.title}>
                {service.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          className="min-h-28 bg-white"
          placeholder="Tell us about the property, timing, or anything we should know."
        />
      </div>

      {error ? (
        <p className="text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}

      <Button type="submit" className="h-12 w-full bg-lime text-base text-ink hover:bg-lime-dark sm:w-auto sm:px-6">
        Get a Free Quote
      </Button>
      <p className="text-xs leading-5 text-ink/60">
        Prefer to talk it through? Call {site.phoneDisplay} for a faster reply.
      </p>
    </form>
  );
}
