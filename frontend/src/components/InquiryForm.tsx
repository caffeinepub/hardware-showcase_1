import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Phone, Mail, MessageSquare, User, Loader2, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useSubmitInquiry } from '../hooks/useQueries';

interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export default function InquiryForm() {
  const [showSuccess, setShowSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InquiryFormData>();

  const submitInquiryMutation = useSubmitInquiry();

  const onSubmit = async (data: InquiryFormData) => {
    try {
      await submitInquiryMutation.mutateAsync(data);
      setShowSuccess(true);
      reset();
      setTimeout(() => setShowSuccess(false), 5000);
    } catch (error) {
      console.error('Failed to submit inquiry:', error);
    }
  };

  return (
    <section id="inquiry-form" className="py-16 md:py-24">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Get in Touch
            </h2>
            <p className="text-lg text-muted-foreground">
              Have a question or need a quote? We're here to help with your hardware needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Information */}
            <Card className="bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle className="font-display text-2xl">Contact Information</CardTitle>
                <CardDescription className="text-primary-foreground/80">
                  Reach out to us directly
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="rounded-full bg-primary-foreground/10 p-3">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Phone</h3>
                    <a
                      href="tel:9081025155"
                      className="text-primary-foreground/90 hover:text-primary-foreground transition-colors text-lg font-medium"
                    >
                      9081025155
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="rounded-full bg-primary-foreground/10 p-3">
                    <MessageSquare className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Business Hours</h3>
                    <p className="text-primary-foreground/90">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-primary-foreground/20">
                  <p className="text-sm text-primary-foreground/80">
                    We specialize in providing high-quality furniture fittings and architectural hardware for
                    residential and commercial projects.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Inquiry Form */}
            <Card>
              <CardHeader>
                <CardTitle className="font-display text-2xl">Send us a Message</CardTitle>
                <CardDescription>Fill out the form and we'll get back to you shortly</CardDescription>
              </CardHeader>
              <CardContent>
                {showSuccess ? (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <CheckCircle2 className="h-16 w-16 text-primary mb-4" />
                    <h3 className="font-semibold text-xl mb-2">Thank You!</h3>
                    <p className="text-muted-foreground">
                      Your inquiry has been submitted successfully. We'll contact you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        Name <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="name"
                          placeholder="Your full name"
                          className="pl-10"
                          {...register('name', { required: 'Name is required' })}
                        />
                      </div>
                      {errors.name && (
                        <p className="text-sm text-destructive">{errors.name.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          className="pl-10"
                          {...register('email', {
                            required: 'Email is required',
                            pattern: {
                              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                              message: 'Invalid email address',
                            },
                          })}
                        />
                      </div>
                      {errors.email && (
                        <p className="text-sm text-destructive">{errors.email.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">
                        Phone <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="Your phone number"
                          className="pl-10"
                          {...register('phone', { required: 'Phone number is required' })}
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-sm text-destructive">{errors.phone.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">
                        Message <span className="text-destructive">*</span>
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your requirements..."
                        rows={4}
                        {...register('message', { required: 'Message is required' })}
                      />
                      {errors.message && (
                        <p className="text-sm text-destructive">{errors.message.message}</p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={submitInquiryMutation.isPending}
                    >
                      {submitInquiryMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        'Send Inquiry'
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

