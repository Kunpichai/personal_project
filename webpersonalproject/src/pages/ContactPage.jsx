import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent successfully! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-linear-to-br from-red-500 via-red-600 to-orange-500 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0YzMuMzEgMCA2IDIuNjkgNiA2cy0yLjY5IDYtNiA2LTYtMi42OS02LTYgMi42OS02IDYtNk0wIDIwYzMuMzEgMCA2IDIuNjkgNiA2cy0yLjY5IDYtNiA2LTYtMi42OS02LTYgMi42OS02IDYtNiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
        <div className="container mx-auto px-4 lg:px-6 py-20 text-center relative">
          <h1 className="mb-4 text-white text-3xl lg:text-4xl">Contact Us</h1>
          <p className="text-white/90 max-w-2xl mx-auto text-lg">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-6 py-12 lg:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-5">
              <div className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-linear-to-r from-red-500 to-orange-500 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-lg">
                      <Phone className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 mb-2">Phone</h3>
                      <p className="text-gray-600 text-sm">+66 2 123 4567</p>
                      <p className="text-gray-600 text-sm">+66 2 123 4568</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-linear-to-r from-red-500 to-orange-500 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-lg">
                      <Mail className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 mb-2">Email</h3>
                      <p className="text-gray-600 text-sm">info@foodhub.com</p>
                      <p className="text-gray-600 text-sm">support@foodhub.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-linear-to-r from-red-500 to-orange-500 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-lg">
                      <MapPin className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 mb-2">Office</h3>
                      <p className="text-gray-600 text-sm">
                        123 Sukhumvit Road<br />
                        Khlong Toei, Bangkok<br />
                        10110 Thailand
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-linear-to-r from-red-500 to-orange-500 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-lg">
                      <Clock className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 mb-2">Business Hours</h3>
                      <p className="text-gray-600 text-sm">Monday - Friday: 9:00 - 18:00</p>
                      <p className="text-gray-600 text-sm">Saturday: 10:00 - 16:00</p>
                      <p className="text-gray-600 text-sm">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="border-0 shadow-xl">
                <div className="p-8 lg:p-10">
                  <h2 className="text-gray-900 mb-6">Send us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name">Your Name</label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                          className='flex items-center gap-2 has-disabled:opacity-50'
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="email">Email Address</label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                          className='flex items-center gap-2 has-disabled:opacity-50'
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="phone">Phone Number</label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+66 12 345 6789"
                          className='flex items-center gap-2 has-disabled:opacity-50'
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="subject">Subject</label>
                        <input
                          id="subject"
                          name="subject"
                          type="text"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="How can we help?"
                          required
                          className='flex items-center gap-2 has-disabled:opacity-50'
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message">Message</label>
                      <div
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us more about your inquiry..."
                        rows={6}
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full md:w-auto bg-linear-to-r justify-center items-center from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600"
                    
                    > Send Message
                    </button>
                  </form>
                </div>
              </div>

              {/* FAQ Section */}
              <div className="mt-10">
                <h2 className="text-gray-900 mb-6">Frequently Asked Questions</h2>
                <div className="space-y-4">
                  <div className="border-0 shadow-md hover:shadow-lg transition-shadow">
                    <div className="p-6">
                      <h3 className="text-gray-900 mb-2">How do I make a reservation?</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Browse our restaurant list, select your preferred restaurant and package,
                        choose your date and time, and complete the booking. You'll receive an
                        instant confirmation.
                      </p>
                    </div>
                  </div>

                  <div className="border-0 shadow-md hover:shadow-lg transition-shadow">
                    <div className="p-6">
                      <h3 className="text-gray-900 mb-2">Can I cancel my reservation?</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Yes, you can cancel your reservation free of charge up to 24 hours before
                        your booking time. Cancellations made within 24 hours may incur a fee.
                      </p>
                    </div>
                  </div>

                  <div className="border-0 shadow-md hover:shadow-lg transition-shadow">
                    <div className="p-6">
                      <h3 className="text-gray-900 mb-2">What payment methods do you accept?</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        We accept all major credit cards, debit cards, and mobile payment methods.
                        Payment is processed securely through our payment gateway.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
