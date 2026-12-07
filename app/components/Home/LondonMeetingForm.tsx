import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { contactUs } from "~/api/form.service";
import BookingInput from "~/components/Project/BookYourViewing/BookingInput";
import Button from "~/UI/Button";

export default function LondonMeetingForm({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sendingRef = useRef(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;
    setError("");
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      setError("Please enter a valid phone number, including country code.");
      return;
    }
    sendingRef.current = true;
    setSubmitting(true);
    try {
      await contactUs({
        type: "contact_us",
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: [
          "London meeting — Mayfair Office",
          "I would like to arrange a meeting at The Mayfair Office, 41–43 Maddox Street, London W1.",
          message.trim(),
        ].filter(Boolean).join("\n\n"),
      });
      setSent(true);
    } catch {
      setError("We couldn't send your request. Please try again, or email info@savoirproperties.com.");
    } finally {
      sendingRef.current = false;
      setSubmitting(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="london-meeting-heading"
      aria-describedby="london-meeting-description"
      onClose={() => { if (!dialogRef.current?.open) onClose(); }}
      onCancel={(event) => { if (sendingRef.current) event.preventDefault(); }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-32px)] max-w-[600px] overflow-y-auto rounded-[15px] border border-[#9b957f] bg-white p-[24px] text-[#111111] backdrop:bg-black/50 lg:p-[40px]"
    >
      <div className="mb-[20px] flex justify-end">
        <button type="button" onClick={onClose} disabled={submitting} className="min-h-[32px] text-[15px] underline underline-offset-4 disabled:opacity-50">
          Close
        </button>
      </div>
      <h2 id="london-meeting-heading" className="CormorantGaramond text-[28px] leading-[1.05] text-[#0A0A0A] lg:text-[44px]">
        Arrange a <span className="italic">London meeting</span>
      </h2>
      <p id="london-meeting-description" className="mt-[16px] text-[15px] leading-[1.65] lg:text-[18px]">
        Meet us at The Mayfair Office on Maddox Street. Share your details and our team will contact you to arrange a suitable time.
      </p>
      {sent ? (
        <div role="status" className="mt-[28px] space-y-[20px]">
          <p className="text-[15px] leading-[1.65] lg:text-[18px]">
            Thank you. Your London meeting request has been sent. Our team will be in touch to confirm the arrangements.
          </p>
          <Button htmlType="button" onClick={onClose} className="w-full !bg-[#2B2B2B] text-[15px] lg:text-[16px]">Done</Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-[20px]" aria-busy={submitting}>
          <fieldset disabled={submitting} className="flex min-w-0 flex-col gap-[20px]">
            <legend className="sr-only">Your contact details</legend>
            <BookingInput placeholder="Enter Full Name" value={name} onChange={setName} name="name" required minLength={2} maxLength={150} autoComplete="name" ariaLabel="Full name" />
            <BookingInput type="email" placeholder="Enter your Email" value={email} onChange={setEmail} name="email" required maxLength={254} autoComplete="email" ariaLabel="Email address" />
            <BookingInput type="tel" placeholder="Enter Phone Number" value={phone} onChange={setPhone} name="phone" required autoComplete="tel" inputMode="tel" ariaLabel="Phone number including country code" />
            <BookingInput type="textAria" placeholder="Preferred dates (optional)" value={message} onChange={setMessage} name="message" required={false} maxLength={3000} ariaLabel="Preferred dates or additional details (optional)" />
          </fieldset>
          {error && <p role="alert" className="mt-[20px] text-[15px] leading-[1.65]">{error}</p>}
          <p className="my-[24px] text-[15px] leading-[1.65]">
            We'll use your details to respond to this enquiry. Read our{" "}
            <Link to="/privacy-policy" target="_blank" rel="noreferrer" className="underline underline-offset-4">Privacy Policy</Link>.
          </p>
          <Button htmlType="submit" disabled={submitting} className="min-h-[44px] w-full !rounded-[13px] !bg-[#2B2B2B] text-[15px] hover:!bg-[#242424] lg:text-[16px]">
            {submitting ? "Sending..." : "Request a London Meeting"}
          </Button>
        </form>
      )}
    </dialog>
  );
}
