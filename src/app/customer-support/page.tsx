'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { submitSupportRequest } from '@/app/actions/support';

const faqs = [
  {
    question: "What is your shipping policy?",
    answer: "We offer free shipping on all orders across India. Orders are typically processed within 1-2 business days and delivered within 5-7 business days."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 15-day return policy for all items in their original condition. Please contact our support team to initiate a return."
  },
  {
    question: "How do I care for my jewellery?",
    answer: "To keep your jewellery looking its best, avoid contact with water, perfumes, and lotions. Store it in a dry place, preferably in the pouch it came in."
  },
  {
    question: "Are your products hypoallergenic?",
    answer: "Our jewellery is made with a high-quality brass base and is plated with gold or silver. While we use nickel-free plating, individual reactions can vary. If you have sensitive skin, please wear with caution."
  }
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Submitting...' : 'Submit'}
    </Button>
  );
}

export default function CustomerSupportPage() {
  const [state, formAction] = useActionState(submitSupportRequest, undefined);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.success) {
      toast({
        title: 'Message Sent!',
        description: 'We have received your message and will get back to you shortly.',
      });
    } else if (state?.error) {
       toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: state.error,
      });
    }
  }, [state, toast]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold font-headline">Customer Support</h1>
          <p className="mt-2 text-lg text-muted-foreground">We're here to help. How can we assist you?</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <Card>
            <CardHeader>
              <CardTitle>Contact Us</CardTitle>
              <CardDescription>Send us a message and we'll get back to you.</CardDescription>
            </CardHeader>
            <CardContent>
              <form action={formAction} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" required />
                </div>
                <SubmitButton />
              </form>
            </CardContent>
          </Card>
          
          <div>
            <h2 className="text-2xl font-bold font-headline mb-4">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
}
