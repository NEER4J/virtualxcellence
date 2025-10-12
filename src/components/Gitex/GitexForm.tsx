"use client";
import React, { useState } from "react";
import toast from "react-hot-toast";

interface FormData {
  Name: string;
  Email: string;
  Phone: string;
  Company: string;
  Messages: string;
}

const GitexForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    Name: "",
    Email: "",
    Phone: "",
    Company: "",
    Messages: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { Name, Email, Phone, Company, Messages } = formData;
    if (!Name.trim() || !Email.trim() || !Messages.trim()) {
      toast.error("Please fill in all the required fields before submitting.");
      return;
    }

    const toastId = toast.loading("Sending your message...");
    try {
      // Send data to API route which handles both database save and Google Sheets
      const response = await fetch('/api/gitex-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: Name.trim(),
          email: Email.trim(),
          phone: Phone.trim() || undefined,
          company: Company.trim() || undefined,
          message: Messages.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send message');
      }

      toast.success("Thank you for connecting with us! We'll get back to you soon.", {
        id: toastId,
      });
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error("Something went wrong. Please try again.", { id: toastId });
    }
  };

  return (
    <>
      <style jsx>{`
        .success-message {
              text-align: center;
    border-radius: .5rem;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
        }
        
        .success-icon {
          font-size: 2.5rem;
          color: #6b7280;
          margin-bottom: 1rem;
        }
        
        .success-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #111827;
          margin-bottom: 0.75rem;
        }
        
        .success-description {
          font-size: 1rem;
          color: #6b7280;
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }
        
        .main-contact-title{
          color: #0e0f11;
          font-size: 3rem;
          line-height: 1.3;
          }

          @media (max-width: 768px) {
            .main-contact-title{
              font-size: 2rem;
            }
          }

      `}</style>
      <section className="contact-area section-spacing-top">
        <div className="container mt-3" style={{ maxWidth: '40rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '2rem' }}>
          <div className="contact-area-inner section-spacing">
            <div className="">
              <div className="fade-anim mb-5" data-direction="right">
                <div className="section-title-wrapper">
                  <div className="title-wrapper">
                    <h2 className="section-title text-center main-contact-title">Connect with Virtual Xcellence at <span style={{ color: '#ed3439', fontWeight: '600' }}>GITEX 2025</span></h2>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-center">Connect with our team at GITEX 2025. We&apos;re here to discuss AI, automation, and business transformation solutions that can help your organization grow.</p>
                </div>
              </div>
              <div className="contact-wrap fade-anim" data-direction="left">
                {isSubmitted ? (
                  <div className="success-message">
                    <div className="success-icon">
                    </div>
                    <h3 className="success-title">Thank You!</h3>
                    <p className="success-description">
                      Your message has been sent successfully. We&apos;ll get back to you soon.
                    </p>
                    <button 
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          Name: "",
                          Email: "",
                          Phone: "",
                          Company: "",
                          Messages: "",
                        });
                      }}
                      className="t-btn t-btn-group"
                    >
                      <span className="t-btn t-btn-circle">
                        <i className="fa-solid fa-plus"></i>
                      </span>
                      <span className="t-btn t-btn-primary">Send Another Message</span>
                      <span className="t-btn t-btn-circle">
                        <i className="fa-solid fa-plus"></i>
                      </span>
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="contact-formwrap">
                      <div className="contact-formfield">
                        <img
                          className="input-icon"
                          src="/assets/imgs/icon/icon-19.webp"
                          alt="icon"
                        />
                        <h3 className="title">What&apos;s your name?</h3>
                        <input
                          type="text"
                          name="Name"
                          id="Name"
                          placeholder="Full name here"
                          value={formData.Name}
                          onChange={handleChange}
                        />
                      </div>
                      
                      <div className="contact-formfield">
                        <img
                          className="input-icon"
                          src="/assets/imgs/icon/icon-20.webp"
                          alt="icon"
                        />
                        <h3 className="title">What&apos;s your e-mail?</h3>
                        <input
                          type="email"
                          name="Email"
                          id="Email"
                          placeholder="Enter your mail here"
                          value={formData.Email}
                          onChange={handleChange}
                        />
                      </div>
                      
                      <div className="contact-formfield">
                        <img
                          className="input-icon"
                          src="/assets/imgs/icon/icon-18.webp"
                          alt="icon"
                        />
                        <h3 className="title">What&apos;s your phone number?</h3>
                        <input
                          type="tel"
                          name="Phone"
                          id="Phone"
                          placeholder="Enter your phone number"
                          value={formData.Phone}
                          onChange={handleChange}
                        />
                      </div>
                      
                      <div className="contact-formfield">
                        <img
                          className="input-icon"
                          src="/assets/imgs/icon/icon-19.webp"
                          alt="icon"
                        />
                        <h3 className="title">What&apos;s your company?</h3>
                        <input
                          type="text"
                          name="Company"
                          id="Company"
                          placeholder="Enter your company name"
                          value={formData.Company}
                          onChange={handleChange}
                        />
                      </div>
                      
                      <div className="contact-formfield messages">
                        <img
                          className="input-icon"
                          src="/assets/imgs/icon/icon-21.webp"
                          alt="icon"
                        />
                        <h3 className="title">Have any message?</h3>
                        <textarea
                          name="Messages"
                          id="Messages"
                          placeholder="Write your message here"
                          value={formData.Messages}
                          onChange={handleChange}
                          rows={2}
                        />
                      </div>
                    </div>
                    <div className="submit-btn">
                      <button type="submit" className="t-btn t-btn-group">
                        <span className="t-btn t-btn-circle">
                          <i className="fa-solid fa-arrow-right"></i>
                        </span>
                        <span className="t-btn t-btn-primary">Contact Us</span>
                        <span className="t-btn t-btn-circle">
                          <i className="fa-solid fa-arrow-right"></i>
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default GitexForm;
