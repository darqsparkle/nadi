import React from 'react'
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12">Visit Us</h1>
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
              <div className="space-y-4">
                <div>
                  <strong>Phone:</strong> +916379451899
                </div>
                <div>
                  <strong>Email:</strong> astrologerssm@gmail.com
                </div>
                <div>
                  <strong>Address:</strong> Pune, Maharashtra, India
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-4">Get In Touch</h2>
              <form className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full p-3 border rounded-lg"
                />
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full p-3 border rounded-lg"
                />
                <textarea 
                  placeholder="Your Message" 
                  rows={4}
                  className="w-full p-3 border rounded-lg"
                ></textarea>
                <Button className="w-full">Send Message</Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact
